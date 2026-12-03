import { ApplicationMenu, Record } from '@servicenow/sdk/core'

/**
 * Navigator menu. Module roles mirror the table read ACLs (acls.now.ts) so nobody
 * sees a module that would open an empty, access-denied list:
 *   - Audit log, agents, wall clearances : admin + compliance
 *   - Restricted list                    : compliance only (it is MNPI)
 *   - Breach cases, all crossings, import  : compliance only
 *   - Request / my wall-crossings          : everyone signed in
 * agent_executor is a service identity and gets no navigation.
 */

const ADMIN = 'x_2086130_aict.admin'
const COMPLIANCE = 'x_2086130_aict.compliance_officer'

export const sentinelWallMenu = ApplicationMenu({
    $id: Now.ID['menu_sentinel_wall'],
    title: 'Sentinel-Wall',
    hint: 'MNPI AI Control Tower',
    description: 'Information-barrier enforcement and audit for enterprise AI agents.',
    // No menu-level role: everyone signed in can request a wall-crossing. Each module
    // below carries its own roles.
    active: true,
    order: 100,
})

/* ---------- Monitoring ---------- */

Record({
    $id: Now.ID['module_sep_monitoring'],
    table: 'sys_app_module',
    data: {
        title: 'Monitoring',
        application: sentinelWallMenu,
        link_type: 'SEPARATOR',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 100,
    },
})

Record({
    $id: Now.ID['module_audit_log'],
    table: 'sys_app_module',
    data: {
        title: 'AI Audit Log',
        application: sentinelWallMenu,
        link_type: 'LIST',
        name: 'x_2086130_aict_audit_log',
        filter: 'ORDERBYDESCsys_created_on',
        hint: 'Every evaluated prompt, retrieval and response',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 200,
    },
})

Record({
    $id: Now.ID['module_audit_violations'],
    table: 'sys_app_module',
    data: {
        title: 'Blocked and Redacted',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'x_2086130_aict_audit_log',
        filter: 'decisionINblocked,redacted^ORDERBYDESCsys_created_on',
        hint: 'Interactions the control tower stopped or cleaned',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 300,
    },
})

Record({
    $id: Now.ID['module_audit_review'],
    table: 'sys_app_module',
    data: {
        title: 'Flagged for Review',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'x_2086130_aict_audit_log',
        filter: 'decision=flagged^ORDERBYDESCsys_created_on',
        hint: 'Watch-list hits and low-confidence matches for the Control Room',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 400,
    },
})

/* ---------- AI agents ---------- */

Record({
    $id: Now.ID['module_sep_agents'],
    table: 'sys_app_module',
    data: {
        title: 'AI Agents',
        application: sentinelWallMenu,
        link_type: 'SEPARATOR',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 500,
    },
})

Record({
    $id: Now.ID['module_agents'],
    table: 'sys_app_module',
    data: {
        title: 'All Agents',
        application: sentinelWallMenu,
        link_type: 'LIST',
        name: 'x_2086130_aict_agent',
        hint: 'Registered AI agents and their side of the wall',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 600,
    },
})

Record({
    $id: Now.ID['module_agents_quarantined'],
    table: 'sys_app_module',
    data: {
        title: 'Quarantined Agents',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'x_2086130_aict_agent',
        filter: 'status=quarantined^ORDERBYDESCquarantined_at',
        hint: 'Agents stopped by a circuit breaker, awaiting Compliance release',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 700,
    },
})

/* ---------- Information barrier ---------- */

Record({
    $id: Now.ID['module_sep_barrier'],
    table: 'sys_app_module',
    data: {
        title: 'Information Barrier',
        application: sentinelWallMenu,
        link_type: 'SEPARATOR',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 800,
    },
})

Record({
    $id: Now.ID['module_restricted_list'],
    table: 'sys_app_module',
    data: {
        title: 'Restricted and Watch List',
        application: sentinelWallMenu,
        link_type: 'LIST',
        name: 'x_2086130_aict_restricted_entity',
        filter: 'ORDERBYlist_type^ORDERBYdeal_code_name',
        hint: 'Live deals, issuers and tickers (Compliance only)',
        roles: [COMPLIANCE],
        active: true,
        order: 900,
    },
})

Record({
    $id: Now.ID['module_wall_clearances'],
    table: 'sys_app_module',
    data: {
        title: 'Wall Clearances',
        application: sentinelWallMenu,
        link_type: 'LIST',
        name: 'x_2086130_aict_wall_clearance',
        hint: 'Which side of the wall each user sits on, and active wall-crossings',
        roles: [ADMIN, COMPLIANCE],
        active: true,
        order: 1000,
    },
})

/* ---------- Breach cases (Compliance) ---------- */

Record({
    $id: Now.ID['module_sep_cases'],
    table: 'sys_app_module',
    data: {
        title: 'Breach Cases',
        application: sentinelWallMenu,
        link_type: 'SEPARATOR',
        roles: [COMPLIANCE],
        active: true,
        order: 20,
    },
})

Record({
    $id: Now.ID['module_cases_open'],
    table: 'sys_app_module',
    data: {
        title: 'Open Cases',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'x_2086130_aict_breach_case',
        filter: 'active=true^ORDERBYpriority^ORDERBYDESClast_breach',
        hint: 'Breach cases awaiting triage or decision',
        roles: [COMPLIANCE],
        active: true,
        order: 30,
    },
})

Record({
    $id: Now.ID['module_cases_mine'],
    table: 'sys_app_module',
    data: {
        title: 'Assigned to Me',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'x_2086130_aict_breach_case',
        filter: 'active=true^assigned_to=javascript:gs.getUserID()^ORDERBYpriority',
        roles: [COMPLIANCE],
        active: true,
        order: 40,
    },
})

Record({
    $id: Now.ID['module_cases_all'],
    table: 'sys_app_module',
    data: {
        title: 'All Cases',
        application: sentinelWallMenu,
        link_type: 'LIST',
        name: 'x_2086130_aict_breach_case',
        filter: 'ORDERBYDESCsys_created_on',
        roles: [COMPLIANCE],
        active: true,
        order: 50,
    },
})

Record({
    $id: Now.ID['module_cases_false_positives'],
    table: 'sys_app_module',
    data: {
        title: 'Dismissed False Positives',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'x_2086130_aict_breach_case',
        filter: 'triage_outcome=false_positive^ORDERBYmatch_method^ORDERBYDESCtriaged_at',
        hint: 'Grouped by match method: the input for threshold tuning',
        roles: [COMPLIANCE],
        active: true,
        order: 60,
    },
})

/* ---------- Wall-crossings ---------- */

Record({
    $id: Now.ID['module_sep_crossings'],
    table: 'sys_app_module',
    data: {
        title: 'Wall-Crossings',
        application: sentinelWallMenu,
        link_type: 'SEPARATOR',
        active: true,
        order: 1100,
    },
})

Record({
    $id: Now.ID['module_crossing_request'],
    table: 'sys_app_module',
    data: {
        title: 'Request a Wall-Crossing',
        application: sentinelWallMenu,
        link_type: 'NEW',
        name: 'x_2086130_aict_wall_crossing',
        hint: 'Ask to be brought over the wall for one deal',
        active: true,
        order: 1110,
    },
})

Record({
    $id: Now.ID['module_crossing_mine'],
    table: 'sys_app_module',
    data: {
        title: 'My Wall-Crossings',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'x_2086130_aict_wall_crossing',
        filter: 'user=javascript:gs.getUserID()^ORDERBYDESCsys_created_on',
        active: true,
        order: 1120,
    },
})

Record({
    $id: Now.ID['module_crossing_active'],
    table: 'sys_app_module',
    data: {
        title: 'Active Crossings',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'x_2086130_aict_wall_crossing',
        filter: 'state=active^ORDERBYexpires',
        hint: 'Everyone currently over the wall, soonest expiry first',
        roles: [COMPLIANCE],
        active: true,
        order: 1130,
    },
})

Record({
    $id: Now.ID['module_crossing_all'],
    table: 'sys_app_module',
    data: {
        title: 'All Crossing Requests',
        application: sentinelWallMenu,
        link_type: 'LIST',
        name: 'x_2086130_aict_wall_crossing',
        filter: 'ORDERBYDESCsys_created_on',
        roles: [COMPLIANCE],
        active: true,
        order: 1140,
    },
})

/* ---------- Restricted-list feed (Compliance) ---------- */

Record({
    $id: Now.ID['module_import_sources'],
    table: 'sys_app_module',
    data: {
        title: 'Restricted List Feed',
        application: sentinelWallMenu,
        link_type: 'FILTER',
        name: 'sys_data_source',
        filter: 'nameSTARTSWITHSentinel-Wall Restricted List',
        hint: 'Data sources for the scheduled sync and one-off CSV uploads (needs import_admin)',
        roles: [COMPLIANCE],
        active: true,
        order: 950,
    },
})
