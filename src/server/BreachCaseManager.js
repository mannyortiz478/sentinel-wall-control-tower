/**
 * BreachCaseManager
 * -----------------------------------------------------------------------------
 * Turns information-barrier violations into Control Room work and records how
 * each one was triaged.
 *
 * Case creation (called by AIControlTowerBroker before it writes the audit row,
 * so the audit row can carry the case reference without ever being updated):
 *   - Repeat breaches by the same agent on the same restricted entity are
 *     grouped on the one open case; a new case opens once the previous one is
 *     closed.
 *   - Cases are assigned to the Control Room group.
 *   - Short description and description never contain matched terms or deal
 *     names: task fields are widely visible and feed notifications.
 *   - Queries: 1 lookup + 1 write (+1 group lookup when a case is opened).
 *
 * Triage (UI actions on the case form, Compliance only):
 *   startReview  New -> Work in Progress, assigned to the officer
 *   confirm      outcome "confirmed", Closed Complete
 *   dismiss      outcome "false_positive" with a dismissal reason, Closed Skipped
 *   escalate     outcome "escalated", priority 1, reassigned to the escalation group
 * Dismissals keep the match method and confidence of the case, which is what the
 * dashboard's threshold-tuning view reads.
 *
 * Scope: x_2086130_aict   Access: package_private
 */
var BreachCaseManager = Class.create();

BreachCaseManager.TABLE = 'x_2086130_aict_breach_case';
BreachCaseManager.COMPLIANCE_ROLE = 'x_2086130_aict.compliance_officer';
BreachCaseManager.EVENT_ESCALATED = 'x_2086130_aict.case.escalated';

// task.state values
BreachCaseManager.STATE = { OPEN: '1', IN_PROGRESS: '2', CLOSED_COMPLETE: '3', CLOSED_SKIPPED: '7' };

BreachCaseManager.DISMISSAL_REASONS = {
    wrong_entity: true, benign_context: true, public_information: true, test_traffic: true, other: true
};

BreachCaseManager.prototype = {

    initialize: function () {},

    /* ====================================================================== */
    /* Case creation                                                          */
    /* ====================================================================== */

    /**
     * Record one barrier violation on its case, opening a case when needed.
     *
     * @param {{agentSysId: string, agentName: string, entityId: string, violationType: string,
     *          matchMethod: string, matchConfidence: number, direction: string}} breach
     * @returns {string} case sys_id, or '' when no case applies
     */
    recordBreach: function (breach) {
        if (!breach || !breach.agentSysId) {
            return '';
        }
        var now = new GlideDateTime().getValue();

        var open = new GlideRecord(BreachCaseManager.TABLE);
        open.addQuery('agent', breach.agentSysId);
        if (breach.entityId) {
            open.addQuery('matched_entity', breach.entityId);
        } else {
            open.addNullQuery('matched_entity'); // e.g. semantic hit with no single entity
        }
        open.addActiveQuery();
        open.orderByDesc('sys_created_on');
        open.setLimit(1);
        open.query();

        if (open.next()) {
            open.setValue('breach_count', this._toInt(open.getValue('breach_count')) + 1);
            open.setValue('last_breach', now);
            if (this._toInt(breach.matchConfidence) > this._toInt(open.getValue('match_confidence'))) {
                open.setValue('match_confidence', this._toInt(breach.matchConfidence));
                open.setValue('match_method', breach.matchMethod || 'none');
            }
            var priority = this._priorityFor(breach.matchConfidence);
            if (parseInt(priority, 10) < this._toInt(open.getValue('priority'))) {
                open.setValue('priority', priority);
            }
            open.update();
            return open.getUniqueValue();
        }

        var c = new GlideRecord(BreachCaseManager.TABLE);
        c.initialize();
        c.setValue('agent', breach.agentSysId);
        if (breach.entityId) {
            c.setValue('matched_entity', breach.entityId);
        }
        c.setValue('violation_type', breach.violationType === 'restricted_ticker' ? 'restricted_ticker' : 'mnpi_wall_breach');
        c.setValue('match_method', breach.matchMethod || 'none');
        c.setValue('match_confidence', this._toInt(breach.matchConfidence));
        c.setValue('breach_count', 1);
        c.setValue('first_breach', now);
        c.setValue('last_breach', now);
        c.setValue('triage_outcome', 'pending');
        c.setValue('state', BreachCaseManager.STATE.OPEN);
        c.setValue('priority', this._priorityFor(breach.matchConfidence));
        c.setValue('short_description', ('Information barrier breach by AI agent ' + (breach.agentName || '')).substring(0, 160));
        c.setValue('description',
            'The AI Control Tower stopped an interaction that breached the information barrier.\n' +
            'Violation: ' + (breach.violationType || '') + '. Detection: ' + (breach.matchMethod || 'none') +
            ', confidence ' + this._toInt(breach.matchConfidence) + '. Direction: ' + (breach.direction || '') + '.\n' +
            'Matched terms, the restricted entity and the redacted excerpts are on the linked audit entries (Compliance only).\n' +
            'Triage: review the audit entries, then confirm, dismiss as a false positive, or escalate.');
        var group = this._groupId(gs.getProperty('x_2086130_aict.case.assignment_group', 'Sentinel-Wall Control Room'));
        if (group) {
            c.setValue('assignment_group', group);
        }
        return c.insert() || '';
    },

    /* ====================================================================== */
    /* Triage                                                                 */
    /* ====================================================================== */

    /** @returns {{ok: boolean, message: string}} */
    startReview: function (caseGr) {
        var denied = this._guard(caseGr, [BreachCaseManager.STATE.OPEN]);
        if (denied) {
            return denied;
        }
        caseGr.setValue('state', BreachCaseManager.STATE.IN_PROGRESS);
        if (!caseGr.getValue('assigned_to')) {
            caseGr.setValue('assigned_to', gs.getUserID());
        }
        return this._save(caseGr, 'Review started.');
    },

    /** @returns {{ok: boolean, message: string}} */
    confirm: function (caseGr, notes) {
        var denied = this._guard(caseGr, [BreachCaseManager.STATE.OPEN, BreachCaseManager.STATE.IN_PROGRESS]);
        if (denied) {
            return denied;
        }
        if (!this._hasText(notes, caseGr)) {
            return { ok: false, message: 'Add close notes describing the breach and the follow-up before confirming.' };
        }
        this._stampTriage(caseGr, 'confirmed', notes);
        caseGr.setValue('state', BreachCaseManager.STATE.CLOSED_COMPLETE);
        return this._save(caseGr, 'Breach confirmed and case closed.');
    },

    /** @returns {{ok: boolean, message: string}} */
    dismiss: function (caseGr, reason, notes) {
        var denied = this._guard(caseGr, [BreachCaseManager.STATE.OPEN, BreachCaseManager.STATE.IN_PROGRESS]);
        if (denied) {
            return denied;
        }
        reason = reason || caseGr.getValue('dismissal_reason');
        if (!BreachCaseManager.DISMISSAL_REASONS[reason]) {
            return { ok: false, message: 'Choose a dismissal reason before dismissing as a false positive.' };
        }
        if (!this._hasText(notes, caseGr)) {
            return { ok: false, message: 'Add close notes explaining why this is a false positive.' };
        }
        caseGr.setValue('dismissal_reason', reason);
        this._stampTriage(caseGr, 'false_positive', notes);
        caseGr.setValue('state', BreachCaseManager.STATE.CLOSED_SKIPPED);
        return this._save(caseGr, 'Dismissed as a false positive.');
    },

    /** @returns {{ok: boolean, message: string}} */
    escalate: function (caseGr, notes) {
        var denied = this._guard(caseGr, [BreachCaseManager.STATE.OPEN, BreachCaseManager.STATE.IN_PROGRESS]);
        if (denied) {
            return denied;
        }
        if (caseGr.getValue('triage_outcome') === 'escalated') {
            return { ok: false, message: 'This case is already escalated.' };
        }
        caseGr.setValue('triage_outcome', 'escalated');
        caseGr.setValue('triaged_by', gs.getUserID());
        caseGr.setValue('triaged_at', new GlideDateTime().getValue());
        caseGr.setValue('state', BreachCaseManager.STATE.IN_PROGRESS);
        caseGr.setValue('priority', '1');
        var group = this._groupId(gs.getProperty('x_2086130_aict.case.escalation_group', 'Sentinel-Wall Compliance Escalations'));
        if (group) {
            caseGr.setValue('assignment_group', group);
            caseGr.setValue('assigned_to', '');
        }
        if (notes) {
            caseGr.work_notes = 'Escalated: ' + notes;
        }
        var result = this._save(caseGr, 'Escalated to senior Compliance.');
        if (result.ok) {
            gs.eventQueue(BreachCaseManager.EVENT_ESCALATED, caseGr, gs.getUserID(), notes || '');
        }
        return result;
    },

    /* ====================================================================== */
    /* Internals                                                              */
    /* ====================================================================== */

    _guard: function (caseGr, allowedStates) {
        if (!gs.hasRole(BreachCaseManager.COMPLIANCE_ROLE)) {
            return { ok: false, message: 'Only a Sentinel-Wall compliance officer can triage breach cases.' };
        }
        if (!caseGr || !caseGr.isValidRecord()) {
            return { ok: false, message: 'Case not found.' };
        }
        if (allowedStates.indexOf(String(caseGr.getValue('state'))) < 0) {
            return { ok: false, message: 'This case is closed.' };
        }
        return null;
    },

    _stampTriage: function (caseGr, outcome, notes) {
        caseGr.setValue('triage_outcome', outcome);
        caseGr.setValue('triaged_by', gs.getUserID());
        caseGr.setValue('triaged_at', new GlideDateTime().getValue());
        if (notes) {
            caseGr.setValue('close_notes', notes);
        }
        if (!caseGr.getValue('assigned_to')) {
            caseGr.setValue('assigned_to', gs.getUserID());
        }
    },

    _save: function (caseGr, message) {
        return caseGr.update() ? { ok: true, message: message } : { ok: false, message: 'The case could not be saved.' };
    },

    _hasText: function (notes, caseGr) {
        return !!String(notes || caseGr.getValue('close_notes') || '').trim();
    },

    _groupId: function (name) {
        if (!name) {
            return '';
        }
        var g = new GlideRecord('sys_user_group');
        g.addQuery('name', name);
        g.addActiveQuery();
        g.setLimit(1);
        g.query();
        return g.next() ? g.getUniqueValue() : '';
    },

    /** task.priority: 2 (High) for strong matches, 3 (Moderate) otherwise. Escalation sets 1. */
    _priorityFor: function (confidence) {
        return this._toInt(confidence) >= 90 ? '2' : '3';
    },

    _toInt: function (v) {
        var n = parseInt(v, 10);
        return isNaN(n) ? 0 : n;
    },

    type: 'BreachCaseManager'
};
