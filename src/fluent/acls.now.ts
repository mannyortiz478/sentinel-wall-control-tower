import { Acl } from '@servicenow/sdk/core'
import { adminRole, complianceOfficerRole, agentExecutorRole } from './roles.now'

/**
 * Access model (deny by default - scoped tables have no access without an ACL):
 *
 *  Table              | admin        | compliance_officer | agent_executor
 *  -------------------+--------------+--------------------+---------------
 *  AI Agent           | CRUD*        | R / W              | R
 *  Restricted List    | -            | CRUD               | -
 *  Wall Clearance     | R            | CRUD               | -
 *  AI Audit Log       | R (no MNPI)  | R                  | C
 *
 *  * admin cannot change Status / Quarantine reason (field ACLs) - only Compliance can.
 *
 * adminOverrides is false wherever MNPI or the audit trail is involved, so the
 * platform 'admin' role does not silently bypass the information barrier.
 *
 * Note: the broker and validator use GlideRecord (system context), so an
 * agent_executor can have a prompt evaluated without ever being able to read
 * the restricted list itself.
 */

/* ----------------------------- AI Agent registry ----------------------------- */

export const agentRead = Acl({
    $id: Now.ID['acl_agent_read'],
    type: 'record',
    table: 'x_2086130_aict_agent',
    operation: 'read',
    decisionType: 'allow',
    roles: [adminRole, complianceOfficerRole, agentExecutorRole],
    adminOverrides: true,
    active: true,
    description: 'Registry is readable by all Sentinel-Wall roles',
})

export const agentCreate = Acl({
    $id: Now.ID['acl_agent_create'],
    type: 'record',
    table: 'x_2086130_aict_agent',
    operation: 'create',
    decisionType: 'allow',
    roles: [adminRole],
    adminOverrides: true,
    active: true,
    description: 'Only application admins onboard AI agents',
})

export const agentWrite = Acl({
    $id: Now.ID['acl_agent_write'],
    type: 'record',
    table: 'x_2086130_aict_agent',
    operation: 'write',
    decisionType: 'allow',
    roles: [adminRole, complianceOfficerRole],
    adminOverrides: true,
    active: true,
    description: 'Admins maintain agents; Compliance quarantines/releases them',
})

export const agentDelete = Acl({
    $id: Now.ID['acl_agent_delete'],
    type: 'record',
    table: 'x_2086130_aict_agent',
    operation: 'delete',
    decisionType: 'allow',
    roles: [adminRole],
    adminOverrides: true,
    active: true,
    description: 'Only application admins remove AI agents (prefer status = Retired)',
})

export const agentStatusWrite = Acl({
    $id: Now.ID['acl_agent_status_write'],
    type: 'record',
    table: 'x_2086130_aict_agent',
    field: 'status',
    operation: 'write',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Quarantine and release are Compliance decisions',
})

export const agentQuarantineReasonWrite = Acl({
    $id: Now.ID['acl_agent_quarantine_reason_write'],
    type: 'record',
    table: 'x_2086130_aict_agent',
    field: 'quarantine_reason',
    operation: 'write',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Quarantine reason is owned by Compliance',
})

export const agentViolationThresholdWrite = Acl({
    $id: Now.ID['acl_agent_violation_threshold_write'],
    type: 'record',
    table: 'x_2086130_aict_agent',
    field: 'violation_threshold',
    operation: 'write',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Breaker sensitivity is owned by Compliance',
})

/* --------------------------- Restricted / watch list -------------------------- */

export const restrictedRead = Acl({
    $id: Now.ID['acl_restricted_read'],
    type: 'record',
    table: 'x_2086130_aict_restricted_entity',
    operation: 'read',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Restricted list is MNPI: Control Room only',
})

export const restrictedCreate = Acl({
    $id: Now.ID['acl_restricted_create'],
    type: 'record',
    table: 'x_2086130_aict_restricted_entity',
    operation: 'create',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Control Room adds deals to the restricted list',
})

export const restrictedWrite = Acl({
    $id: Now.ID['acl_restricted_write'],
    type: 'record',
    table: 'x_2086130_aict_restricted_entity',
    operation: 'write',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Control Room maintains the restricted list',
})

export const restrictedDelete = Acl({
    $id: Now.ID['acl_restricted_delete'],
    type: 'record',
    table: 'x_2086130_aict_restricted_entity',
    operation: 'delete',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Control Room removes entries (prefer Active = false)',
})

/* -------------------------------- Wall clearance ------------------------------ */

export const clearanceRead = Acl({
    $id: Now.ID['acl_clearance_read'],
    type: 'record',
    table: 'x_2086130_aict_wall_clearance',
    operation: 'read',
    decisionType: 'allow',
    roles: [adminRole, complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Clearances are visible to admins and Compliance',
})

export const clearanceCreate = Acl({
    $id: Now.ID['acl_clearance_create'],
    type: 'record',
    table: 'x_2086130_aict_wall_clearance',
    operation: 'create',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Compliance grants wall clearances',
})

export const clearanceWrite = Acl({
    $id: Now.ID['acl_clearance_write'],
    type: 'record',
    table: 'x_2086130_aict_wall_clearance',
    operation: 'write',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Compliance maintains wall clearances and wall-crossings',
})

export const clearanceDelete = Acl({
    $id: Now.ID['acl_clearance_delete'],
    type: 'record',
    table: 'x_2086130_aict_wall_clearance',
    operation: 'delete',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Compliance revokes wall clearances',
})

export const clearanceWallCrossDealRead = Acl({
    $id: Now.ID['acl_clearance_wall_cross_deal_read'],
    type: 'record',
    table: 'x_2086130_aict_wall_clearance',
    field: 'wall_cross_deal',
    operation: 'read',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Wall-cross deal reveals a deal code name: Compliance only',
})

/* --------------------------------- AI audit log ------------------------------- */

export const auditRead = Acl({
    $id: Now.ID['acl_audit_read'],
    type: 'record',
    table: 'x_2086130_aict_audit_log',
    operation: 'read',
    decisionType: 'allow',
    roles: [adminRole, complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Audit trail is readable by admins (operations) and Compliance (surveillance)',
})

export const auditCreate = Acl({
    $id: Now.ID['acl_audit_create'],
    type: 'record',
    table: 'x_2086130_aict_audit_log',
    operation: 'create',
    decisionType: 'allow',
    roles: [agentExecutorRole],
    adminOverrides: false,
    active: true,
    description: 'Only agent executors (via the broker) create audit entries',
})

export const auditWrite = Acl({
    $id: Now.ID['acl_audit_write'],
    type: 'record',
    table: 'x_2086130_aict_audit_log',
    operation: 'write',
    decisionType: 'allow',
    script: `answer = false;`,
    adminOverrides: false,
    active: true,
    description: 'Audit entries are immutable: nobody may update them',
})

export const auditDelete = Acl({
    $id: Now.ID['acl_audit_delete'],
    type: 'record',
    table: 'x_2086130_aict_audit_log',
    operation: 'delete',
    decisionType: 'allow',
    script: `answer = false;`,
    adminOverrides: false,
    active: true,
    description: 'Audit entries are immutable: nobody may delete them',
})

export const auditMatchedTermsRead = Acl({
    $id: Now.ID['acl_audit_matched_terms_read'],
    type: 'record',
    table: 'x_2086130_aict_audit_log',
    field: 'matched_terms',
    operation: 'read',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Matched terms are MNPI: Compliance only',
})

export const auditRedactedExcerptRead = Acl({
    $id: Now.ID['acl_audit_redacted_excerpt_read'],
    type: 'record',
    table: 'x_2086130_aict_audit_log',
    field: 'redacted_excerpt',
    operation: 'read',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Excerpts may carry deal context: Compliance only',
})

export const auditMatchedEntityRead = Acl({
    $id: Now.ID['acl_audit_matched_entity_read'],
    type: 'record',
    table: 'x_2086130_aict_audit_log',
    field: 'matched_entity',
    operation: 'read',
    decisionType: 'allow',
    roles: [complianceOfficerRole],
    adminOverrides: false,
    active: true,
    description: 'Matched entity reveals a deal code name: Compliance only',
})
