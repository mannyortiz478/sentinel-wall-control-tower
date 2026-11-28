import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { adminRole, complianceOfficerRole } from './roles.now'

/**
 * Navigator menu. Module roles mirror the table read ACLs (acls.now.ts) so nobody
 * sees a module that would open an empty, access-denied list:
 *   - Audit log, agents, wall clearances : admin + compliance
 *   - Restricted list                    : compliance only (it is MNPI)
 * agent_executor is a service identity and gets no navigation.
 */

const ADMIN = 'x_2086130_aict.admin'
const COMPLIANCE = 'x_2086130_aict.compliance_officer'

export const sentinelWallMenu = ApplicationMenu({
    $id: Now.ID['menu_sentinel_wall'],
    title: 'Sentinel-Wall',
    hint: 'MNPI AI Control Tower',
    description: 'Information-barrier enforcement and audit for enterprise AI agents.',
    roles: [adminRole, complianceOfficerRole],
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
