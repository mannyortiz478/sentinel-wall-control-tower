/**
 * RestrictedListSync
 * -----------------------------------------------------------------------------
 * Keeps x_2086130_aict_restricted_entity in step with the bank's restricted-list
 * system of record through the import set "Sentinel-Wall Restricted List Import"
 * (CSV over HTTPS on a schedule, or an uploaded CSV).
 *
 *   prepareRow  transform onBefore: validates a staging row, marks the target as
 *               feed-owned, re-activates it and stamps last_synced.
 *   reconcile   transform onComplete: feed-owned entries that were NOT in this
 *               import are deactivated (the deal left the list upstream).
 *
 * Fail-safe for a control that fails open when its list shrinks:
 *   - Manual entries (source = manual) are never touched by the feed.
 *   - If the import delivered no valid rows, nothing is removed.
 *   - If the removals would exceed x_2086130_aict.import.max_removal_pct of the
 *     active feed entries (default 20%), nothing is removed and the Control Room
 *     is alerted instead: a truncated or empty file must not empty the list.
 *
 * Scope: x_2086130_aict   Access: package_private
 */
var RestrictedListSync = Class.create();

RestrictedListSync.TABLE_ENTITY = 'x_2086130_aict_restricted_entity';
RestrictedListSync.TABLE_STAGING = 'x_2086130_aict_restricted_import';
RestrictedListSync.EVENT_ANOMALY = 'x_2086130_aict.list.sync_anomaly';
RestrictedListSync.LIST_TYPES = { restricted: true, watch: true };
RestrictedListSync.DEAL_TYPES = { m_and_a: true, ipo: true, follow_on: true, debt: true, restructuring: true };

RestrictedListSync.prototype = {

    initialize: function () {
        var pct = parseInt(gs.getProperty('x_2086130_aict.import.max_removal_pct', '20'), 10);
        this.maxRemovalPct = (isNaN(pct) || pct < 0) ? 20 : Math.min(pct, 100);
    },

    /**
     * Validate a staging row and prepare the target. Called from the transform's
     * onBefore script.
     *
     * @param {GlideRecord} source staging row
     * @param {GlideRecord} target restricted entity about to be written
     * @returns {string} '' when the row is good, otherwise the reason to skip it
     */
    prepareRow: function (source, target) {
        var code = String(source.getValue('u_deal_code_name') || '').trim();
        var issuer = String(source.getValue('u_issuer_name') || '').trim();
        if (!code || !issuer) {
            return 'deal_code_name and issuer_name are required';
        }
        var listType = String(source.getValue('u_list_type') || 'restricted').trim().toLowerCase();
        if (!RestrictedListSync.LIST_TYPES[listType]) {
            return 'unknown list_type "' + listType + '"';
        }
        var dealType = String(source.getValue('u_deal_type') || '').trim().toLowerCase();
        if (dealType && !RestrictedListSync.DEAL_TYPES[dealType]) {
            return 'unknown deal_type "' + dealType + '"';
        }

        target.setValue('list_type', listType);
        target.setValue('deal_type', dealType);
        target.setValue('source', 'feed');
        target.setValue('active', true);
        target.setValue('last_synced', new GlideDateTime().getValue());
        return '';
    },

    /**
     * Deactivate feed-owned entries missing from this import, within the safety limit.
     *
     * @param {string} importSetId sys_import_set sys_id of the run that just finished
     * @returns {{seen: number, feedActive: number, toRemove: number, removed: number, anomaly: string}}
     */
    reconcile: function (importSetId) {
        var result = { seen: 0, feedActive: 0, toRemove: 0, removed: 0, anomaly: '' };

        // 1 query: code names delivered in this run. Rows the transform skipped as invalid
        // (state 'ignored') still count as seen, so bad data never removes an existing entry.
        var seen = {};
        var rows = new GlideRecord(RestrictedListSync.TABLE_STAGING);
        rows.addQuery('sys_import_set', importSetId);
        rows.addQuery('sys_import_state', 'IN', 'inserted,updated,ignored');
        rows.query();
        while (rows.next()) {
            var code = String(rows.getValue('u_deal_code_name') || '').trim().toLowerCase();
            if (code && !seen[code]) {
                seen[code] = true;
                result.seen++;
            }
        }

        // 1 query: feed-owned entries that are currently active
        var missing = [];
        var feed = new GlideRecord(RestrictedListSync.TABLE_ENTITY);
        feed.addQuery('source', 'feed');
        feed.addQuery('active', true);
        feed.query();
        while (feed.next()) {
            result.feedActive++;
            if (!seen[String(feed.getValue('deal_code_name') || '').toLowerCase()]) {
                missing.push(feed.getUniqueValue());
            }
        }
        result.toRemove = missing.length;

        if (result.seen === 0) {
            result.anomaly = 'The import delivered no valid rows; no entries were removed.';
        } else if (result.feedActive > 0 && (missing.length * 100) / result.feedActive > this.maxRemovalPct) {
            result.anomaly = 'The import would remove ' + missing.length + ' of ' + result.feedActive +
                ' feed entries, above the ' + this.maxRemovalPct + '% limit; no entries were removed.';
        }

        if (result.anomaly) {
            gs.error('[Sentinel-Wall] Restricted-list sync held: ' + result.anomaly);
            var run = new GlideRecord('sys_import_set');
            if (run.get(importSetId)) {
                gs.eventQueue(RestrictedListSync.EVENT_ANOMALY, run, result.anomaly, String(result.toRemove));
            }
            return result;
        }

        if (missing.length > 0) {
            var today = new GlideDateTime().getLocalDate().getValue();
            var gone = new GlideRecord(RestrictedListSync.TABLE_ENTITY);
            gone.addQuery('sys_id', 'IN', missing.join(','));
            gone.query();
            while (gone.next()) {
                gone.setValue('active', false);
                if (!gone.getValue('effective_to') || gone.getValue('effective_to') > today) {
                    gone.setValue('effective_to', today);
                }
                if (gone.update()) {
                    result.removed++;
                }
            }
        }
        gs.info('[Sentinel-Wall] Restricted-list sync: ' + result.seen + ' row(s) in feed, ' +
            result.removed + ' entr' + (result.removed === 1 ? 'y' : 'ies') + ' deactivated.');
        return result;
    },

    type: 'RestrictedListSync'
};
