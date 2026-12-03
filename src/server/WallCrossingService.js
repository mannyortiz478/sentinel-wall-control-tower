/**
 * WallCrossingService
 * -----------------------------------------------------------------------------
 * Lifecycle of x_2086130_aict_wall_crossing: one row per person per deal.
 *
 *   requested -> pending_deal_lead -> pending_compliance -> active -> expired
 *                         \                 \                  \-> revoked
 *                          \-> rejected      \-> rejected
 *   (requester may cancel while the request is still pending)
 *
 * The approval chain itself is the Flow "Sentinel-Wall - Wall-crossing approval".
 * This script include holds the rules the flow and the business rules rely on:
 *
 *   prepareRequest  before insert. Resolves the typed code name to a deal and its
 *                   deal lead in system context. The requester learns nothing about
 *                   whether the code name exists: an unknown name produces the same
 *                   request, which Compliance then rejects. The restricted list is
 *                   never browsable by requesters.
 *   activate        before update to "active": stamps valid_from / expires from the
 *                   requested duration (capped by x_2086130_aict.crossing.max_days).
 *   expireDue       scheduled job: moves lapsed crossings to "expired". The validator
 *                   already ignores them once expires has passed; this keeps state honest.
 *   revoke / cancel UI actions.
 *
 * Scope: x_2086130_aict   Access: package_private
 */
var WallCrossingService = Class.create();

WallCrossingService.TABLE = 'x_2086130_aict_wall_crossing';
WallCrossingService.TABLE_RESTRICTED = 'x_2086130_aict_restricted_entity';
WallCrossingService.COMPLIANCE_ROLE = 'x_2086130_aict.compliance_officer';
WallCrossingService.OPEN_STATES = 'requested,pending_deal_lead,pending_compliance,active';
WallCrossingService.PENDING_STATES = { requested: true, pending_deal_lead: true, pending_compliance: true };

WallCrossingService.prototype = {

    initialize: function () {
        var max = parseInt(gs.getProperty('x_2086130_aict.crossing.max_days', '30'), 10);
        this.maxDays = (isNaN(max) || max < 1) ? 30 : max;
    },

    /**
     * Before-insert preparation of a new request.
     * @param {GlideRecord} current
     * @returns {{ok: boolean, message: string}} ok=false means abort the insert
     */
    prepareRequest: function (current) {
        var isCompliance = gs.hasRole(WallCrossingService.COMPLIANCE_ROLE);

        // People request for themselves; Compliance may raise one for anyone.
        if (!isCompliance || !current.getValue('user')) {
            current.setValue('user', gs.getUserID());
        }

        var code = this.normaliseCode(current.getValue('requested_deal_code'));
        if (!code) {
            return { ok: false, message: 'Enter the deal code name you were given.' };
        }
        current.setValue('requested_deal_code', code);

        var days = parseInt(current.getValue('duration_days'), 10);
        if (isNaN(days) || days < 1) {
            days = 1;
        }
        current.setValue('duration_days', Math.min(days, this.maxDays));

        // Workflow-owned fields always start clean, whatever the caller supplied.
        current.setValue('state', 'requested');
        current.setValue('deal_lead_approval', 'not_requested');
        current.setValue('compliance_approval', 'not_requested');
        current.setValue('valid_from', '');
        current.setValue('expires', '');
        current.setValue('deal', '');
        current.setValue('deal_lead', '');

        if (this._hasOpenRequest(current.getValue('user'), code)) {
            return { ok: false, message: 'There is already an open request or active crossing for this code name.' };
        }

        // System-context lookup: the requester cannot read the restricted list.
        var deal = new GlideRecord(WallCrossingService.TABLE_RESTRICTED);
        deal.addQuery('deal_code_name', code);
        deal.addQuery('active', true);
        deal.addQuery('list_type', 'restricted');
        deal.setLimit(1);
        deal.query();
        if (deal.next()) {
            current.setValue('deal', deal.getUniqueValue());
            var lead = deal.getValue('deal_lead');
            // A deal lead never approves their own crossing; Compliance alone decides then.
            if (lead && lead !== current.getValue('user')) {
                current.setValue('deal_lead', lead);
            }
        }
        return { ok: true, message: '' };
    },

    /**
     * Before-update when state becomes "active".
     * Refuses activation of a request that never resolved to a deal.
     * @param {GlideRecord} current
     * @returns {{ok: boolean, message: string}}
     */
    activate: function (current) {
        if (!current.getValue('deal')) {
            return { ok: false, message: 'The code name did not match a live restricted deal, so the crossing cannot be activated.' };
        }
        var days = parseInt(current.getValue('duration_days'), 10);
        if (isNaN(days) || days < 1) {
            days = 1;
        }
        days = Math.min(days, this.maxDays);
        var from = new GlideDateTime();
        var to = new GlideDateTime();
        to.addDaysUTC(days);
        current.setValue('valid_from', from.getValue());
        current.setValue('expires', to.getValue());
        return { ok: true, message: '' };
    },

    /**
     * Scheduled housekeeping.
     * @returns {number} crossings expired
     */
    expireDue: function () {
        var gr = new GlideRecord(WallCrossingService.TABLE);
        gr.addQuery('state', 'active');
        gr.addQuery('expires', '<=', new GlideDateTime().getValue());
        gr.setLimit(5000);
        gr.query();
        var count = 0;
        while (gr.next()) {
            gr.setValue('state', 'expired');
            gr.setValue('closed_reason', 'Expired on schedule');
            if (gr.update()) {
                count++;
            }
        }
        if (count > 0) {
            gs.info('[Sentinel-Wall] Expired ' + count + ' wall-crossing(s).');
        }
        return count;
    },

    /** Compliance ends an active crossing early. */
    revoke: function (gr, reason) {
        if (!gs.hasRole(WallCrossingService.COMPLIANCE_ROLE)) {
            return { ok: false, message: 'Only a Sentinel-Wall compliance officer can revoke a wall-crossing.' };
        }
        if (gr.getValue('state') !== 'active') {
            return { ok: false, message: 'Only an active crossing can be revoked.' };
        }
        gr.setValue('state', 'revoked');
        gr.setValue('closed_reason', ('Revoked by ' + gs.getUserDisplayName() + (reason ? ': ' + reason : '')).substring(0, 500));
        return gr.update() ? { ok: true, message: 'Wall-crossing revoked.' } : { ok: false, message: 'Could not save.' };
    },

    /** The requester (or Compliance) withdraws a request that has not been decided. */
    cancel: function (gr) {
        var mine = gr.getValue('user') === gs.getUserID() || gr.getValue('sys_created_by') === gs.getUserName();
        if (!mine && !gs.hasRole(WallCrossingService.COMPLIANCE_ROLE)) {
            return { ok: false, message: 'Only the requester or Compliance can cancel this request.' };
        }
        if (!WallCrossingService.PENDING_STATES[gr.getValue('state')]) {
            return { ok: false, message: 'Only a pending request can be cancelled.' };
        }
        gr.setValue('state', 'cancelled');
        gr.setValue('closed_reason', 'Cancelled by ' + gs.getUserDisplayName());
        return gr.update() ? { ok: true, message: 'Request cancelled.' } : { ok: false, message: 'Could not save.' };
    },

    /** Trim and collapse whitespace; matching against deal_code_name is case-insensitive in the database. */
    normaliseCode: function (code) {
        return String(code || '').replace(/\s+/g, ' ').trim().substring(0, 80);
    },

    _hasOpenRequest: function (userId, code) {
        var gr = new GlideRecord(WallCrossingService.TABLE);
        gr.addQuery('user', userId);
        gr.addQuery('requested_deal_code', code);
        gr.addQuery('state', 'IN', WallCrossingService.OPEN_STATES);
        gr.setLimit(1);
        gr.query();
        return gr.hasNext();
    },

    type: 'WallCrossingService'
};
