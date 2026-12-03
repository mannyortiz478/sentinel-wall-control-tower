import { AnnotationType, Form, List, UiPolicy, default_view } from '@servicenow/sdk/core'

/**
 * Form and list layouts (default view) plus the UI policies that keep the forms
 * honest. Field-level ACLs still decide who can read MNPI fields (matched terms,
 * redacted excerpt, matched entity, wall-cross deal); a field placed on a form
 * here is simply hidden from users those ACLs exclude.
 */

/* ========================================================================== */
/* AI Agent                                                                   */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_agent',
    view: default_view,
    sections: [
        {
            caption: 'Agent',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'agent_id', type: 'table_field' },
                        { field: 'wall_side', type: 'table_field' },
                        { field: 'owner', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'status', type: 'table_field' },
                        { field: 'llm_provider', type: 'table_field' },
                        { field: 'llm_model', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'description', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Circuit breakers',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['annotation_agent_breakers'],
                            text: 'The agent is quarantined automatically when it reaches its violation threshold inside the breaker window, or uses up its daily token budget. Only a compliance officer can release it.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'daily_token_budget', type: 'table_field' },
                        { field: 'violation_threshold', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'quarantined_at', type: 'table_field' },
                        { field: 'released_by', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'quarantine_reason', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Audit trail',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ type: 'list', listType: '12M', listRef: 'x_2086130_aict_audit_log.agent' }],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_agent',
    view: default_view,
    columns: ['name', 'agent_id', 'wall_side', 'status', 'owner', 'llm_model', 'daily_token_budget', 'quarantined_at'],
})

// Audit entries shown on the agent form
List({
    table: 'x_2086130_aict_audit_log',
    view: default_view,
    parent: 'x_2086130_aict_agent',
    columns: ['number', 'sys_created_on', 'direction', 'decision', 'violation_type', 'match_method', 'total_tokens'],
})

UiPolicy({
    $id: Now.ID['uip_agent_quarantine_fields'],
    table: 'x_2086130_aict_agent',
    shortDescription: 'Show quarantine details only while the agent is quarantined',
    conditions: 'status=quarantined^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    actions: [
        { field: 'quarantined_at', visible: true, readOnly: true },
        { field: 'quarantine_reason', visible: true },
    ],
})

/* ========================================================================== */
/* Restricted List Entity                                                     */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_restricted_entity',
    view: default_view,
    sections: [
        {
            caption: 'Deal',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'deal_code_name', type: 'table_field' },
                        { field: 'issuer_name', type: 'table_field' },
                        { field: 'ticker', type: 'table_field' },
                        { field: 'deal_type', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'list_type', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                        { field: 'effective_from', type: 'table_field' },
                        { field: 'effective_to', type: 'table_field' },
                        { field: 'deal_lead', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Detection terms',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['annotation_entity_terms'],
                            text: 'The code name, issuer, ticker and aliases are matched exactly, through disguised spellings and through typos. Descriptors block only near deal language. The semantic profile goes to the optional LLM classifier, so it must not contain names or tickers.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                        { field: 'aliases', type: 'table_field' },
                        { field: 'descriptors', type: 'table_field' },
                        { field: 'semantic_profile', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Notes',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ field: 'notes', type: 'table_field' }],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_restricted_entity',
    view: default_view,
    columns: ['deal_code_name', 'issuer_name', 'ticker', 'list_type', 'deal_type', 'active', 'effective_to', 'deal_lead'],
})

/* ========================================================================== */
/* Wall Clearance                                                             */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_wall_clearance',
    view: default_view,
    sections: [
        {
            caption: 'Clearance',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'user', type: 'table_field' },
                        { field: 'wall_side', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                    ],
                    rightElements: [{ field: 'approved_by', type: 'table_field' }],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'justification', type: 'table_field' }],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_wall_clearance',
    view: default_view,
    columns: ['user', 'wall_side', 'active', 'approved_by', 'justification'],
})

/* ========================================================================== */
/* AI Audit Log (read-only: write/delete ACLs deny everyone)                  */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_audit_log',
    view: default_view,
    sections: [
        {
            caption: 'Decision',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'decision', type: 'table_field' },
                        { field: 'violation_type', type: 'table_field' },
                        { field: 'direction', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'sys_created_on', type: 'table_field' },
                        { field: 'agent', type: 'table_field' },
                        { field: 'agent_identifier', type: 'table_field' },
                        { field: 'user', type: 'table_field' },
                        { field: 'user_wall_side', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'reason', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Detection',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'match_method', type: 'table_field' },
                        { field: 'match_confidence', type: 'table_field' },
                        { field: 'semantic_checked', type: 'table_field' },
                    ],
                    rightElements: [{ field: 'matched_entity', type: 'table_field' }],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'matched_terms', type: 'table_field' },
                        { field: 'redacted_excerpt', type: 'table_field' },
                        { field: 'content_hash', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Usage',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'llm_model', type: 'table_field' },
                        { field: 'prompt_tokens', type: 'table_field' },
                        { field: 'completion_tokens', type: 'table_field' },
                        { field: 'total_tokens', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'estimated_cost', type: 'table_field' },
                        { field: 'evaluation_ms', type: 'table_field' },
                        { field: 'request_id', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_audit_log',
    view: default_view,
    columns: [
        'number',
        'sys_created_on',
        'agent',
        'user',
        'direction',
        'decision',
        'violation_type',
        'match_method',
        'match_confidence',
        'total_tokens',
    ],
})

// Only violations carry an excerpt and only matches carry detection detail.
UiPolicy({
    $id: Now.ID['uip_audit_hide_empty_detection'],
    table: 'x_2086130_aict_audit_log',
    shortDescription: 'Hide detection fields on rows with no match',
    conditions: 'match_method=none^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    actions: [
        { field: 'match_confidence', visible: false },
        { field: 'matched_entity', visible: false },
        { field: 'matched_terms', visible: false },
        { field: 'redacted_excerpt', visible: false },
    ],
})

/* ========================================================================== */
/* Breach Case (extends task)                                                 */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_breach_case',
    view: default_view,
    sections: [
        {
            caption: 'Case',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'agent', type: 'table_field' },
                        { field: 'matched_entity', type: 'table_field' },
                        { field: 'violation_type', type: 'table_field' },
                        { field: 'breach_count', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        { field: 'priority', type: 'table_field' },
                        { field: 'assignment_group', type: 'table_field' },
                        { field: 'assigned_to', type: 'table_field' },
                        { field: 'triage_outcome', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'short_description', type: 'table_field' },
                        { field: 'description', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Detection',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'match_method', type: 'table_field' },
                        { field: 'match_confidence', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'first_breach', type: 'table_field' },
                        { field: 'last_breach', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Triage',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['annotation_case_triage'],
                            text: 'Review the audit entries below, then use the buttons: Confirm breach (close notes required), Dismiss as false positive (reason and close notes required) or Escalate. Dismissal reasons feed the tuning tab of the Control Room dashboard.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [{ field: 'dismissal_reason', type: 'table_field' }],
                    rightElements: [
                        { field: 'triaged_by', type: 'table_field' },
                        { field: 'triaged_at', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'close_notes', type: 'table_field' },
                        { field: 'work_notes', type: 'table_field' },
                        { type: 'formatter', formatterRef: 'Activities_Filtered' },
                    ],
                },
            ],
        },
        {
            caption: 'Audit entries',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ type: 'list', listType: '12M', listRef: 'x_2086130_aict_audit_log.breach_case' }],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_breach_case',
    view: default_view,
    columns: ['number', 'priority', 'state', 'triage_outcome', 'agent', 'violation_type', 'match_method', 'breach_count', 'last_breach', 'assigned_to'],
})

// Audit entries shown on the case form
List({
    table: 'x_2086130_aict_audit_log',
    view: default_view,
    parent: 'x_2086130_aict_breach_case',
    columns: ['number', 'sys_created_on', 'user', 'direction', 'decision', 'match_method', 'match_confidence', 'matched_terms'],
})

UiPolicy({
    $id: Now.ID['uip_case_dismissal_reason'],
    table: 'x_2086130_aict_breach_case',
    shortDescription: 'Show the dismissal reason while a case is open or once it was dismissed',
    conditions: 'stateIN1,2^ORtriage_outcome=false_positive^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    actions: [{ field: 'dismissal_reason', visible: true }],
})

UiPolicy({
    $id: Now.ID['uip_case_closed_read_only'],
    table: 'x_2086130_aict_breach_case',
    shortDescription: 'Closed cases are read-only',
    conditions: 'active=false^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    actions: [
        { field: 'dismissal_reason', readOnly: true },
        { field: 'close_notes', readOnly: true },
        { field: 'assigned_to', readOnly: true },
        { field: 'assignment_group', readOnly: true },
        { field: 'priority', readOnly: true },
    ],
})

/* ========================================================================== */
/* Wall-Crossing                                                              */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_wall_crossing',
    view: default_view,
    sections: [
        {
            caption: 'Request',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['annotation_crossing_request'],
                            text: 'Ask to be brought over the wall for one deal. Enter the code name the deal team gave you; the deal lead and then the Control Room approve. While the crossing is active you are an insider for that deal only.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'user', type: 'table_field' },
                        { field: 'requested_deal_code', type: 'table_field' },
                        { field: 'duration_days', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'state', type: 'table_field' },
                        { field: 'valid_from', type: 'table_field' },
                        { field: 'expires', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'justification', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Approval',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'deal', type: 'table_field' },
                        { field: 'deal_lead', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'deal_lead_approval', type: 'table_field' },
                        { field: 'compliance_approval', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'closed_reason', type: 'table_field' },
                        { type: 'list', listType: '12M', listRef: 'sysapproval_approver.document_id' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_wall_crossing',
    view: default_view,
    columns: ['number', 'user', 'requested_deal_code', 'state', 'valid_from', 'expires', 'sys_created_on'],
})

// On a new request only the requester's own fields are shown.
UiPolicy({
    $id: Now.ID['uip_crossing_new_request'],
    table: 'x_2086130_aict_wall_crossing',
    shortDescription: 'Hide workflow fields on a new request',
    conditions: 'sys_created_onISEMPTY^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    actions: [
        { field: 'state', visible: false },
        { field: 'valid_from', visible: false },
        { field: 'expires', visible: false },
        { field: 'deal', visible: false },
        { field: 'deal_lead', visible: false },
        { field: 'deal_lead_approval', visible: false },
        { field: 'compliance_approval', visible: false },
        { field: 'closed_reason', visible: false },
    ],
})

// Once submitted, the request itself is fixed.
UiPolicy({
    $id: Now.ID['uip_crossing_submitted_read_only'],
    table: 'x_2086130_aict_wall_crossing',
    shortDescription: 'Submitted requests are read-only',
    conditions: 'sys_created_onISNOTEMPTY^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    actions: [
        { field: 'user', readOnly: true },
        { field: 'requested_deal_code', readOnly: true },
        { field: 'duration_days', readOnly: true },
        { field: 'justification', readOnly: true },
    ],
})
