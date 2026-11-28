import { Role } from '@servicenow/sdk/core'

/**
 * Sentinel-Wall security roles.
 *
 * Separation of duties is deliberate: none of these roles contains another.
 *  - admin              : platform/application operations (agent registry, properties).
 *                         Cannot read MNPI terms or release a quarantined agent.
 *  - compliance_officer : Control Room. Owns the restricted list, wall clearances,
 *                         breach review and agent quarantine/release.
 *  - agent_executor     : service identity of AI agents calling the broker.
 *                         Can write audit entries; cannot read the restricted list.
 */
export const adminRole = Role({
    name: 'x_2086130_aict.admin',
    description:
        'Sentinel-Wall application administrator: maintains the AI agent registry and configuration. No access to MNPI content.',
    scopedAdmin: true,
    grantable: true,
})

export const complianceOfficerRole = Role({
    name: 'x_2086130_aict.compliance_officer',
    description:
        'Control Room / Compliance officer: maintains the restricted & watch lists and wall clearances, reviews breaches, quarantines and releases AI agents.',
    elevatedPrivilege: false,
    grantable: true,
})

export const agentExecutorRole = Role({
    name: 'x_2086130_aict.agent_executor',
    description:
        'Service role for AI agents and integrations that route prompts/responses through the AIControlTowerBroker.',
    grantable: true,
})
