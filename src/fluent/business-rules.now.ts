import { BusinessRule } from '@servicenow/sdk/core'

/**
 * Business rules stay thin: each one delegates to a Script Include so the logic
 * is unit-testable and lives in exactly one place (src/server).
 */

/* ---------- Audit log: immutability (defence in depth behind the ACLs) ---------- */

export const auditLogImmutable = BusinessRule({
    $id: Now.ID['br_audit_log_immutable'],
    name: 'Sentinel - Audit Log Immutable',
    table: 'x_2086130_aict_audit_log',
    when: 'before',
    action: ['update', 'delete'],
    order: 10,
    active: true,
    description:
        'Audit entries are write-once. Aborts every update and delete, including scripted ones that bypass ACLs.',
    script: `(function executeRule(current, previous /*null when async*/) {
    gs.addErrorMessage('Sentinel-Wall audit log entries are immutable.');
    gs.warn('[Sentinel-Wall] Blocked attempt to modify audit entry ' + current.getValue('number') + ' by ' + gs.getUserName());
    current.setAbortAction(true);
})(current, previous);`,
})

/* ---------- Audit log: synchronous breach handling + circuit breaker ---------- */

export const breachCircuitBreaker = BusinessRule({
    $id: Now.ID['br_breach_circuit_breaker'],
    name: 'Sentinel - Breach Circuit Breaker',
    table: 'x_2086130_aict_audit_log',
    when: 'after',
    action: ['insert'],
    order: 100,
    active: true,
    filterCondition: 'decisionINblocked,redacted^violation_typeINmnpi_wall_breach,restricted_ticker^EQ',
    description:
        'Runs in the same transaction as the offending request: fires the compliance breach event and quarantines the agent once its violation threshold is reached.',
    script: `(function executeRule(current, previous /*null when async*/) {
    new x_2086130_aict.AIControlTowerBroker().handleBreach(current);
})(current, previous);`,
})

/* ---------- Audit log: asynchronous token spend monitor ---------- */

export const tokenBudgetMonitor = BusinessRule({
    $id: Now.ID['br_token_budget_monitor'],
    name: 'Sentinel - Token Budget Monitor',
    table: 'x_2086130_aict_audit_log',
    when: 'async',
    action: ['insert'],
    order: 200,
    active: true,
    filterCondition: 'total_tokens>0^agentISNOTEMPTY^EQ',
    description:
        "Off the request thread: aggregates the agent's token usage for the day and trips the budget breaker when the daily budget is exhausted.",
    script: `(function executeRule(current, previous /*null when async*/) {
    new x_2086130_aict.AIControlTowerBroker().enforceTokenBudget(current.getValue('agent'));
})(current, previous);`,
})

/* ---------- Agent: quarantine / release governance ---------- */

export const agentStatusGuard = BusinessRule({
    $id: Now.ID['br_agent_status_guard'],
    name: 'Sentinel - Agent Status Guard',
    table: 'x_2086130_aict_agent',
    when: 'before',
    action: ['update'],
    order: 50,
    active: true,
    condition: 'current.status.changes()',
    description:
        'Stamps quarantine metadata and only lets a compliance officer release a quarantined agent.',
    script: `(function executeRule(current, previous /*null when async*/) {
    var was = previous.getValue('status');
    var now = current.getValue('status');

    if (now === 'quarantined') {
        current.setValue('quarantined_at', new GlideDateTime().getValue());
        if (!current.getValue('quarantine_reason')) {
            current.setValue('quarantine_reason', 'Manually quarantined by ' + gs.getUserDisplayName());
        }
        return;
    }

    if (was === 'quarantined') {
        var interactive = gs.getSession().isInteractive();
        if (interactive && !gs.hasRole('x_2086130_aict.compliance_officer')) {
            gs.addErrorMessage('Only a Sentinel-Wall compliance officer can release a quarantined AI agent.');
            current.setAbortAction(true);
            return;
        }
        current.setValue('released_by', gs.getUserID());
    }
})(current, previous);`,
})

export const agentStatusEvents = BusinessRule({
    $id: Now.ID['br_agent_status_events'],
    name: 'Sentinel - Agent Status Events',
    table: 'x_2086130_aict_agent',
    when: 'after',
    action: ['update'],
    order: 100,
    active: true,
    condition: 'current.status.changes()',
    description: 'Publishes agent.quarantined / agent.released for notifications, SIEM and flows.',
    script: `(function executeRule(current, previous /*null when async*/) {
    var was = previous.getValue('status');
    var now = current.getValue('status');

    if (now === 'quarantined') {
        gs.eventQueue('x_2086130_aict.agent.quarantined', current, current.getValue('quarantine_reason'), gs.getUserID());
    } else if (was === 'quarantined' && now === 'active') {
        gs.eventQueue('x_2086130_aict.agent.released', current, gs.getUserID(), previous.getValue('quarantine_reason'));
    }
})(current, previous);`,
})

/* ---------- Restricted list: normalisation ---------- */

export const restrictedEntityNormalise = BusinessRule({
    $id: Now.ID['br_restricted_entity_normalise'],
    name: 'Sentinel - Restricted Entity Normalise',
    table: 'x_2086130_aict_restricted_entity',
    when: 'before',
    action: ['insert', 'update'],
    order: 50,
    active: true,
    description: 'Keeps tickers upper-case and trims match terms so the validator patterns stay deterministic.',
    script: `(function executeRule(current, previous /*null when async*/) {
    var ticker = (current.getValue('ticker') || '').replace(/[^A-Za-z0-9.\\-]/g, '').toUpperCase();
    current.setValue('ticker', ticker);
    current.setValue('deal_code_name', (current.getValue('deal_code_name') || '').trim());
    current.setValue('issuer_name', (current.getValue('issuer_name') || '').trim());
})(current, previous);`,
})
