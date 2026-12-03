import { EmailNotification, Record } from '@servicenow/sdk/core'

/**
 * Email notifications for the four Sentinel-Wall events.
 *
 * Recipients are two groups shipped with the app (add members after install)
 * plus, for agent events, the agent's business owner.
 *
 * Content rule: emails leave the platform and its ACLs, so they NEVER contain
 * matched terms, excerpts, deal code names or issuer names - only the audit
 * number, agent, decision metadata and a link back to the secured record.
 * Bodies live in src/email/*.html and are inlined at build time.
 */

/* --------------------------------- groups --------------------------------- */

export const controlRoomGroup = Record({
    $id: Now.ID['group_control_room'],
    table: 'sys_user_group',
    data: {
        name: 'Sentinel-Wall Control Room',
        description:
            'Compliance / Control Room officers notified of MNPI information-barrier breaches and AI agent quarantines.',
        active: true,
    },
})

export const aiOperationsGroup = Record({
    $id: Now.ID['group_ai_operations'],
    table: 'sys_user_group',
    data: {
        name: 'Sentinel-Wall AI Operations',
        description: 'Platform owners notified when an AI agent is quarantined, released or exhausts its token budget.',
        active: true,
    },
})

export const escalationGroup = Record({
    $id: Now.ID['group_compliance_escalations'],
    table: 'sys_user_group',
    data: {
        name: 'Sentinel-Wall Compliance Escalations',
        description: 'Senior Compliance / Legal reviewers who receive escalated breach cases.',
        active: true,
    },
})

/* ------------------------------ MNPI breach ------------------------------- */

export const mnpiBreachNotification = EmailNotification({
    $id: Now.ID['notif_mnpi_breach'],
    table: 'x_2086130_aict_audit_log',
    name: 'Sentinel-Wall - MNPI barrier breach',
    description: 'Alerts the Control Room when an AI interaction is blocked or redacted for an information-barrier breach.',
    active: true,
    mandatory: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2086130_aict.mnpi.breach',
    },
    recipientDetails: {
        recipientGroups: [controlRoomGroup],
        sendToCreator: false, // the creator is the offending agent's service identity
        excludeDelegates: true,
    },
    emailContent: {
        contentType: 'text/html',
        importance: 'high',
        forceDelivery: true,
        subject: '[Sentinel-Wall] Information barrier breach ${number} - ${agent.name}',
        messageHtml: Now.include('../email/mnpi-breach.html'),
    },
})

/* ---------------------------- agent quarantined --------------------------- */

export const agentQuarantinedNotification = EmailNotification({
    $id: Now.ID['notif_agent_quarantined'],
    table: 'x_2086130_aict_agent',
    name: 'Sentinel-Wall - AI agent quarantined',
    description: 'Alerts the Control Room, AI Operations and the agent owner when an agent is quarantined.',
    active: true,
    mandatory: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2086130_aict.agent.quarantined',
    },
    recipientDetails: {
        recipientGroups: [controlRoomGroup, aiOperationsGroup],
        recipientFields: ['owner'],
        sendToCreator: false,
    },
    emailContent: {
        contentType: 'text/html',
        importance: 'high',
        forceDelivery: true,
        subject: '[Sentinel-Wall] AI agent QUARANTINED - ${name}',
        messageHtml: Now.include('../email/agent-quarantined.html'),
    },
})

/* ------------------------------ agent released ---------------------------- */

export const agentReleasedNotification = EmailNotification({
    $id: Now.ID['notif_agent_released'],
    table: 'x_2086130_aict_agent',
    name: 'Sentinel-Wall - AI agent released',
    description: 'Tells AI Operations, the Control Room and the agent owner that a quarantined agent is active again.',
    active: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2086130_aict.agent.released',
    },
    recipientDetails: {
        recipientGroups: [controlRoomGroup, aiOperationsGroup],
        recipientFields: ['owner'],
        sendToCreator: false,
    },
    emailContent: {
        contentType: 'text/html',
        subject: '[Sentinel-Wall] AI agent released - ${name}',
        messageHtml: Now.include('../email/agent-released.html'),
    },
})

/* ------------------------------ budget exceeded --------------------------- */

export const budgetExceededNotification = EmailNotification({
    $id: Now.ID['notif_budget_exceeded'],
    table: 'x_2086130_aict_agent',
    name: 'Sentinel-Wall - AI agent token budget exceeded',
    description: 'Tells AI Operations and the agent owner that an agent used its daily token budget.',
    active: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2086130_aict.budget.exceeded',
    },
    recipientDetails: {
        recipientGroups: [aiOperationsGroup],
        recipientFields: ['owner'],
        sendToCreator: false,
    },
    emailContent: {
        contentType: 'text/html',
        subject: '[Sentinel-Wall] Token budget exceeded - ${name}',
        messageHtml: Now.include('../email/budget-exceeded.html'),
    },
})

/* ------------------------------ case escalated ----------------------------- */

export const caseEscalatedNotification = EmailNotification({
    $id: Now.ID['notif_case_escalated'],
    table: 'x_2086130_aict_breach_case',
    name: 'Sentinel-Wall - Breach case escalated',
    description: 'Tells senior Compliance that a breach case needs their decision.',
    active: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2086130_aict.case.escalated',
    },
    recipientDetails: {
        recipientGroups: [escalationGroup],
        sendToCreator: false,
        excludeDelegates: true,
    },
    emailContent: {
        contentType: 'text/html',
        importance: 'high',
        subject: '[Sentinel-Wall] Breach case ${number} escalated',
        messageHtml: Now.include('../email/case-escalated.html'),
    },
})

/* --------------------------- wall-crossing decided -------------------------- */

export const crossingDecidedNotification = EmailNotification({
    $id: Now.ID['notif_crossing_decided'],
    table: 'x_2086130_aict_wall_crossing',
    name: 'Sentinel-Wall - Wall-crossing decided',
    description: 'Tells the person on the request when their wall-crossing becomes active, is rejected, revoked or expires.',
    active: true,
    triggerConditions: {
        generationType: 'engine',
        onRecordUpdate: true,
        condition: 'stateVALCHANGES^stateINactive,rejected,revoked,expired^EQ',
    },
    recipientDetails: {
        recipientFields: ['user'],
        sendToCreator: true,
        excludeDelegates: true,
    },
    emailContent: {
        contentType: 'text/html',
        subject: '[Sentinel-Wall] Wall-crossing ${number}: ${state}',
        messageHtml: Now.include('../email/crossing-decided.html'),
    },
})

/* ---------------------------- list sync anomaly ---------------------------- */

export const listSyncAnomalyNotification = EmailNotification({
    $id: Now.ID['notif_list_sync_anomaly'],
    table: 'sys_import_set',
    name: 'Sentinel-Wall - Restricted-list sync held',
    description: 'Alerts the Control Room when a restricted-list import looks truncated and its removals are held.',
    active: true,
    mandatory: true,
    triggerConditions: {
        generationType: 'event',
        eventName: 'x_2086130_aict.list.sync_anomaly',
    },
    recipientDetails: {
        recipientGroups: [controlRoomGroup],
        sendToCreator: false,
        excludeDelegates: true,
    },
    emailContent: {
        contentType: 'text/html',
        importance: 'high',
        forceDelivery: true,
        subject: '[Sentinel-Wall] Restricted-list import held - check the feed',
        messageHtml: Now.include('../email/list-sync-anomaly.html'),
    },
})
