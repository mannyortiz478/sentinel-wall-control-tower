import { UiAction } from '@servicenow/sdk/core'
import { complianceOfficerRole } from './roles.now'

/**
 * Breach case triage buttons. Logic lives in BreachCaseManager; each button
 * submits the form first, so close notes and dismissal reason typed on the form
 * are available to the script.
 *
 *   Start review        New -> Work in Progress, assigns the officer
 *   Confirm breach      needs close notes; outcome confirmed, Closed Complete
 *   Dismiss (false +)   needs dismissal reason and close notes; Closed Skipped
 *   Escalate            priority 1, reassigned to Compliance Escalations, notifies them
 */

const CASE = 'x_2086130_aict_breach_case'
UiAction({
    $id: Now.ID['ua_case_start_review'],
    name: 'Start review',
    actionName: 'sentinel_case_start_review',
    table: CASE,
    active: true,
    roles: [complianceOfficerRole],
    condition: "current.state == '1'",
    form: { showButton: true, style: 'primary' },
    order: 100,
    script: `(function () {
    var result = new BreachCaseManager().startReview(current);
    if (result.ok) { gs.addInfoMessage(result.message); } else { gs.addErrorMessage(result.message); }
    action.setRedirectURL(current);
})();`,
})

UiAction({
    $id: Now.ID['ua_case_confirm'],
    name: 'Confirm breach',
    actionName: 'sentinel_case_confirm',
    table: CASE,
    active: true,
    roles: [complianceOfficerRole],
    condition: "current.state == '1' || current.state == '2'",
    hint: 'Record this as a genuine breach and close the case (close notes required)',
    form: { showButton: true },
    order: 200,
    script: `(function () {
    var result = new BreachCaseManager().confirm(current, current.getValue('close_notes'));
    if (result.ok) { gs.addInfoMessage(result.message); } else { gs.addErrorMessage(result.message); }
    action.setRedirectURL(current);
})();`,
})

UiAction({
    $id: Now.ID['ua_case_dismiss'],
    name: 'Dismiss as false positive',
    actionName: 'sentinel_case_dismiss',
    table: CASE,
    active: true,
    roles: [complianceOfficerRole],
    condition: "current.state == '1' || current.state == '2'",
    hint: 'Close as a false positive (dismissal reason and close notes required). Used to tune match thresholds.',
    form: { showButton: true },
    order: 300,
    script: `(function () {
    var result = new BreachCaseManager().dismiss(current, current.getValue('dismissal_reason'), current.getValue('close_notes'));
    if (result.ok) { gs.addInfoMessage(result.message); } else { gs.addErrorMessage(result.message); }
    action.setRedirectURL(current);
})();`,
})

UiAction({
    $id: Now.ID['ua_case_escalate'],
    name: 'Escalate',
    actionName: 'sentinel_case_escalate',
    table: CASE,
    active: true,
    roles: [complianceOfficerRole],
    condition: "(current.state == '1' || current.state == '2') && current.triage_outcome != 'escalated'",
    hint: 'Raise to senior Compliance at priority 1 (add a work note explaining why)',
    form: { showButton: true, style: 'destructive' },
    order: 400,
    script: `(function () {
    var result = new BreachCaseManager().escalate(current, '');
    if (result.ok) { gs.addInfoMessage(result.message); } else { gs.addErrorMessage(result.message); }
    action.setRedirectURL(current);
})();`,
})
