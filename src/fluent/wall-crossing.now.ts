import { BusinessRule, ScheduledScript, UiAction } from '@servicenow/sdk/core'
import { Flow, wfa, trigger, action } from '@servicenow/sdk/automation'
import { complianceOfficerRole } from './roles.now'

/**
 * Wall-crossing request flow.
 *
 *   1. Anyone signed in submits a request for themselves (code name, reason, days).
 *      WallCrossingService.prepareRequest resolves the code name in system context.
 *   2. Flow: deal lead approves (skipped if the code name matched no deal or the
 *      deal has no lead), then the Control Room approves. Each step auto-rejects
 *      after 3 days without an answer.
 *   3. On final approval the crossing becomes "active" and the business rule stamps
 *      valid_from / expires. The validator honours it until it expires.
 *   4. Hourly job moves lapsed crossings to "expired"; Compliance can revoke early.
 */

const CROSSING = 'x_2086130_aict_wall_crossing'

/* ------------------------------ business rules ----------------------------- */

BusinessRule({
    $id: Now.ID['br_crossing_prepare'],
    name: 'Sentinel - Wall-Crossing Prepare Request',
    table: CROSSING,
    when: 'before',
    action: ['insert'],
    order: 50,
    active: true,
    description:
        'Resolves the requested code name to a deal and deal lead without revealing the restricted list, caps the duration and resets workflow fields.',
    script: `(function executeRule(current, previous /*null when async*/) {
    var result = new WallCrossingService().prepareRequest(current);
    if (!result.ok) {
        gs.addErrorMessage(result.message);
        current.setAbortAction(true);
    }
})(current, previous);`,
})

// A cancelled request whose approval is still open must never be activated by the flow.
BusinessRule({
    $id: Now.ID['br_crossing_state_guard'],
    name: 'Sentinel - Wall-Crossing State Guard',
    table: CROSSING,
    when: 'before',
    action: ['update'],
    order: 10,
    active: true,
    condition: 'current.state.changes()',
    description:
        'Closed crossings (rejected, expired, revoked, cancelled) never change state again; an active crossing can only expire or be revoked.',
    script: `(function executeRule(current, previous /*null when async*/) {
    var was = previous.getValue('state');
    var now = current.getValue('state');
    var closed = { rejected: true, expired: true, revoked: true, cancelled: true };
    var allowedFromActive = { expired: true, revoked: true };
    if (closed[was] || (was === 'active' && !allowedFromActive[now])) {
        gs.warn('[Sentinel-Wall] Blocked wall-crossing ' + current.getValue('number') + ' state change ' + was + ' -> ' + now);
        current.setAbortAction(true);
    }
})(current, previous);`,
})

BusinessRule({
    $id: Now.ID['br_crossing_activate'],
    name: 'Sentinel - Wall-Crossing Activate',
    table: CROSSING,
    when: 'before',
    action: ['update'],
    order: 50,
    active: true,
    condition: "current.state.changesTo('active')",
    description: 'Stamps valid_from and expires when a crossing is approved. Refuses activation if the code name never matched a deal.',
    script: `(function executeRule(current, previous /*null when async*/) {
    var result = new WallCrossingService().activate(current);
    if (!result.ok) {
        gs.addErrorMessage(result.message);
        current.setValue('state', 'rejected');
        current.setValue('closed_reason', result.message.substring(0, 500));
    }
})(current, previous);`,
})

/* ---------------------------------- flow ----------------------------------- */

export const wallCrossingFlow = Flow(
    {
        $id: Now.ID['flow_wall_crossing'],
        name: 'Sentinel-Wall - Wall-crossing approval',
        description: 'Deal lead then Compliance approval for a wall-crossing request; activates the crossing on approval.',
        runAs: 'system',
    },
    wfa.trigger(
        trigger.record.created,
        { $id: Now.ID['flow_wall_crossing_trigger'] },
        { table: CROSSING, condition: 'state=requested^EQ', run_flow_in: 'background' }
    ),
    (params) => {
        // Step 1: deal lead (only when the code name resolved to a deal with a lead)
        wfa.flowLogic.if(
            {
                $id: Now.ID['flow_wx_if_deal_lead'],
                condition: `${wfa.dataPill(params.trigger.current.deal_lead, 'reference')}ISNOTEMPTY`,
            },
            () => {
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['flow_wx_set_pending_lead'] },
                    {
                        table_name: CROSSING,
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        values: TemplateValue({ state: 'pending_deal_lead' }),
                    }
                )

                const leadApproval = wfa.action(
                    action.core.askForApproval,
                    { $id: Now.ID['flow_wx_deal_lead_approval'] },
                    {
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        table: CROSSING,
                        approval_reason: 'Wall-crossing request: bring a colleague over the wall for your deal',
                        approval_field: 'deal_lead_approval',
                        approval_conditions: wfa.approvalRules({
                            conditionType: 'OR',
                            ruleSets: [
                                {
                                    action: 'ApprovesRejects',
                                    conditionType: 'AND',
                                    rules: [
                                        [
                                            {
                                                ruleType: 'Any',
                                                users: [wfa.dataPill(params.trigger.current.deal_lead, 'reference')],
                                                groups: [],
                                                manual: false,
                                            },
                                        ],
                                    ],
                                },
                            ],
                        }),
                        due_date: wfa.approvalDueDate({
                            action: 'reject',
                            dateType: 'actual',
                            date: '{}',
                            duration: 3,
                            durationType: 'days',
                            daysSchedule: '',
                        }),
                    }
                )

                wfa.flowLogic.if(
                    {
                        $id: Now.ID['flow_wx_if_lead_not_approved'],
                        condition: `${wfa.dataPill(leadApproval.approval_state, 'choice')}!=approved`,
                    },
                    () => {
                        wfa.action(
                            action.core.updateRecord,
                            { $id: Now.ID['flow_wx_reject_by_lead'] },
                            {
                                table_name: CROSSING,
                                record: wfa.dataPill(params.trigger.current, 'reference'),
                                values: TemplateValue({ state: 'rejected', closed_reason: 'Not approved by the deal lead' }),
                            }
                        )
                        wfa.flowLogic.endFlow({ $id: Now.ID['flow_wx_end_after_lead'] })
                    }
                )
            }
        )

        // Step 2: Control Room
        wfa.action(
            action.core.updateRecord,
            { $id: Now.ID['flow_wx_set_pending_compliance'] },
            {
                table_name: CROSSING,
                record: wfa.dataPill(params.trigger.current, 'reference'),
                values: TemplateValue({ state: 'pending_compliance' }),
            }
        )

        const complianceApproval = wfa.action(
            action.core.askForApproval,
            { $id: Now.ID['flow_wx_compliance_approval'] },
            {
                record: wfa.dataPill(params.trigger.current, 'reference'),
                table: CROSSING,
                approval_reason: 'Wall-crossing request awaiting Control Room approval',
                approval_field: 'compliance_approval',
                approval_conditions: wfa.approvalRules({
                    conditionType: 'OR',
                    ruleSets: [
                        {
                            action: 'ApprovesRejects',
                            conditionType: 'AND',
                            rules: [[{ ruleType: 'Any', users: [], groups: ['85c3ee505b4e42098788d48f9fdcbc51'] /* Sentinel-Wall Control Room (keys.ts: group_control_room) */, manual: false }]],
                        },
                    ],
                }),
                due_date: wfa.approvalDueDate({
                    action: 'reject',
                    dateType: 'actual',
                    date: '{}',
                    duration: 3,
                    durationType: 'days',
                    daysSchedule: '',
                }),
            }
        )

        wfa.flowLogic.if(
            {
                $id: Now.ID['flow_wx_if_compliance_approved'],
                condition: `${wfa.dataPill(complianceApproval.approval_state, 'choice')}=approved`,
            },
            () => {
                // The activate business rule stamps valid_from / expires.
                wfa.action(
                    action.core.updateRecord,
                    { $id: Now.ID['flow_wx_activate'] },
                    {
                        table_name: CROSSING,
                        record: wfa.dataPill(params.trigger.current, 'reference'),
                        values: TemplateValue({ state: 'active' }),
                    }
                )
            }
        )
        wfa.flowLogic.else({ $id: Now.ID['flow_wx_else_compliance_rejected'] }, () => {
            wfa.action(
                action.core.updateRecord,
                { $id: Now.ID['flow_wx_reject_by_compliance'] },
                {
                    table_name: CROSSING,
                    record: wfa.dataPill(params.trigger.current, 'reference'),
                    values: TemplateValue({ state: 'rejected', closed_reason: 'Not approved by Compliance' }),
                }
            )
        })
    }
)

/* ------------------------------ scheduled job ------------------------------ */

ScheduledScript({
    $id: Now.ID['job_expire_wall_crossings'],
    name: 'Sentinel-Wall - Expire wall-crossings',
    active: true,
    frequency: 'periodically',
    executionInterval: { hours: 1, minutes: 0, seconds: 0 },
    executionStart: '2026-01-01 00:05:00',
    script: `new x_2086130_aict.WallCrossingService().expireDue();`,
})

/* -------------------------------- UI actions ------------------------------- */

UiAction({
    $id: Now.ID['ua_crossing_revoke'],
    name: 'Revoke crossing',
    actionName: 'sentinel_revoke_crossing',
    table: CROSSING,
    active: true,
    roles: [complianceOfficerRole],
    condition: "current.state == 'active'",
    hint: 'End this wall-crossing now',
    form: { showButton: true, style: 'destructive' },
    order: 100,
    script: `(function () {
    var result = new WallCrossingService().revoke(current, current.getValue('closed_reason'));
    if (result.ok) { gs.addInfoMessage(result.message); } else { gs.addErrorMessage(result.message); }
    action.setRedirectURL(current);
})();`,
})

UiAction({
    $id: Now.ID['ua_crossing_cancel'],
    name: 'Cancel request',
    actionName: 'sentinel_cancel_crossing',
    table: CROSSING,
    active: true,
    condition:
        "['requested','pending_deal_lead','pending_compliance'].indexOf(String(current.state)) > -1 && (current.user == gs.getUserID() || gs.hasRole('x_2086130_aict.compliance_officer'))",
    hint: 'Withdraw this request before it is decided',
    form: { showButton: true },
    order: 200,
    script: `(function () {
    var result = new WallCrossingService().cancel(current);
    if (result.ok) { gs.addInfoMessage(result.message); } else { gs.addErrorMessage(result.message); }
    action.setRedirectURL(current);
})();`,
})
