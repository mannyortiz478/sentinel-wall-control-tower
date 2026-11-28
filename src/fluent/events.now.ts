import { Record } from '@servicenow/sdk/core'

/**
 * Event Registry (sysevent_register).
 *
 * Fluent has no dedicated Event() construct in SDK 4.x - events are registered
 * with the Record API. event_name is limited to 40 characters, so every
 * "<scope>.<suffix>" below is kept short on purpose.
 *
 * Consumers (Email Notifications, Script Actions, Flow triggers, SIEM forwarders)
 * subscribe by event name.  parm1 / parm2 contracts are documented per event.
 */

/** parm1 = agent sys_id, parm2 = violation type. Record = audit log entry. */
export const mnpiBreachEvent = Record({
    $id: Now.ID['event_mnpi_breach'],
    table: 'sysevent_register',
    data: {
        suffix: 'mnpi.breach',
        event_name: 'x_2086130_aict.mnpi.breach',
        description: 'An AI interaction was blocked or redacted for breaching the MNPI information barrier',
        table: 'x_2086130_aict_audit_log',
        fired_by: 'Business Rule: Sentinel - Breach Circuit Breaker (AIControlTowerBroker)',
        priority: 10,
    },
})

/** parm1 = quarantine reason, parm2 = sys_id of the user/process that tripped it. Record = agent. */
export const agentQuarantinedEvent = Record({
    $id: Now.ID['event_agent_quarantined'],
    table: 'sysevent_register',
    data: {
        suffix: 'agent.quarantined',
        event_name: 'x_2086130_aict.agent.quarantined',
        description: 'An AI agent was quarantined by the circuit breaker or by Compliance',
        table: 'x_2086130_aict_agent',
        fired_by: 'Business Rule: Sentinel - Agent Status Events',
        priority: 10,
    },
})

/** parm1 = releasing user sys_id, parm2 = previous quarantine reason. Record = agent. */
export const agentReleasedEvent = Record({
    $id: Now.ID['event_agent_released'],
    table: 'sysevent_register',
    data: {
        suffix: 'agent.released',
        event_name: 'x_2086130_aict.agent.released',
        description: 'A quarantined AI agent was released back to active by Compliance',
        table: 'x_2086130_aict_agent',
        fired_by: 'Business Rule: Sentinel - Agent Status Events',
        priority: 50,
    },
})

/** parm1 = tokens used today, parm2 = daily budget. Record = agent. */
export const budgetExceededEvent = Record({
    $id: Now.ID['event_budget_exceeded'],
    table: 'sysevent_register',
    data: {
        suffix: 'budget.exceeded',
        event_name: 'x_2086130_aict.budget.exceeded',
        description: 'An AI agent consumed its daily token budget',
        table: 'x_2086130_aict_agent',
        fired_by: 'Business Rule: Sentinel - Token Budget Monitor (AIControlTowerBroker)',
        priority: 50,
    },
})
