import { ImportSet, Record } from '@servicenow/sdk/core'

/**
 * Restricted-list import from the bank's system of record.
 *
 *   Staging table   x_2086130_aict_restricted_import   (tables.now.ts)
 *   Data sources    - "...Feed (HTTPS)": CSV fetched over HTTPS by the scheduled import.
 *                     Set the URL (and basic-auth user/password if needed) after install.
 *                   - "...Upload (CSV)": attach a CSV and click Load All Records, for
 *                     one-off loads and testing. A sample file is in samples/.
 *   Transform       coalesces on deal_code_name; RestrictedListSync validates each row
 *                   and, on completion, deactivates feed entries no longer in the file,
 *                   within the max_removal_pct safety limit.
 *   Schedule        daily at 05:00, shipped INACTIVE until the URL is configured.
 *
 * CSV columns: external_id, deal_code_name, issuer_name, ticker, aliases, descriptors,
 *              list_type (restricted | watch), deal_type, effective_from, effective_to
 *              (dates yyyy-MM-dd). The list is MNPI: keep the feed on an internal,
 *              authenticated endpoint.
 */

const STAGING = 'x_2086130_aict_restricted_import'

export const restrictedListFeedSource = Record({
    $id: Now.ID['ds_restricted_list_feed'],
    table: 'sys_data_source',
    data: {
        name: 'Sentinel-Wall Restricted List Feed (HTTPS)',
        type: 'File',
        format: 'CSV',
        file_retrieval_method: 'HTTPS',
        file_path: 'https://restricted-list.example.invalid/export/restricted-list.csv', // set the real internal URL after install
        csv_delimiter: ',',
        header_row: 1,
        import_set_table_name: STAGING,
        import_set_table_label: 'Restricted List Import',
        batch_size: 500,
    },
})

export const restrictedListUploadSource = Record({
    $id: Now.ID['ds_restricted_list_upload'],
    table: 'sys_data_source',
    data: {
        name: 'Sentinel-Wall Restricted List Upload (CSV)',
        type: 'File',
        format: 'CSV',
        file_retrieval_method: 'Attachment',
        csv_delimiter: ',',
        header_row: 1,
        import_set_table_name: STAGING,
        import_set_table_label: 'Restricted List Import',
        batch_size: 500,
    },
})

export const restrictedListTransform = ImportSet({
    $id: Now.ID['transform_restricted_list'],
    name: 'Sentinel-Wall Restricted List Import',
    sourceTable: STAGING,
    targetTable: 'x_2086130_aict_restricted_entity',
    active: true,
    runBusinessRules: true, // ticker / name normalisation rule
    enforceMandatoryFields: 'onlyMappedFields',
    copyEmptyFields: true,
    createOnEmptyCoalesce: false,
    fields: {
        deal_code_name: { sourceField: 'u_deal_code_name', coalesce: true, coalesceCaseSensitive: false },
        issuer_name: 'u_issuer_name',
        ticker: 'u_ticker',
        aliases: 'u_aliases',
        descriptors: 'u_descriptors',
        external_id: 'u_external_id',
        effective_from: { sourceField: 'u_effective_from', dateFormat: 'yyyy-MM-dd' },
        effective_to: { sourceField: 'u_effective_to', dateFormat: 'yyyy-MM-dd' },
    },
    scripts: [
        {
            $id: Now.ID['transform_restricted_list_before'],
            when: 'onBefore',
            order: 100,
            active: true,
            script: `(function runTransformScript(source, map, log, target /*undefined until onAfter*/) {
    var problem = new x_2086130_aict.RestrictedListSync().prepareRow(source, target);
    if (problem) {
        ignore = true;
        log.warn('Sentinel-Wall: skipped row ' + source.getValue('u_deal_code_name') + ': ' + problem);
    }
})(source, map, log, target);`,
        },
        {
            $id: Now.ID['transform_restricted_list_complete'],
            when: 'onComplete',
            order: 100,
            active: true,
            script: `(function runTransformScript(source, map, log, target /*undefined until onAfter*/) {
    var result = new x_2086130_aict.RestrictedListSync().reconcile(import_set.getUniqueValue());
    var summary = 'Sentinel-Wall sync: ' + result.seen + ' row(s), ' + result.removed + ' deactivated' +
        (result.anomaly ? '. HELD: ' + result.anomaly : '');
    if (result.anomaly) { log.error(summary); } else { log.info(summary); }
})(source, map, log, target);`,
        },
    ],
})

export const restrictedListSchedule = Record({
    $id: Now.ID['sched_restricted_list_import'],
    table: 'scheduled_import_set',
    data: {
        name: 'Sentinel-Wall Restricted List - daily sync',
        data_source: restrictedListFeedSource,
        active: false, // enable once the feed URL and credentials are set
        run_type: 'daily',
        run_time: '1970-01-01 05:00:00',
    },
})
