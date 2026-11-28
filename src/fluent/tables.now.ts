import {
    Table,
    StringColumn,
    IntegerColumn,
    BooleanColumn,
    ChoiceColumn,
    ReferenceColumn,
    DateColumn,
    DateTimeColumn,
    DecimalColumn,
} from '@servicenow/sdk/core'

/* -------------------------------------------------------------------------- */
/* 1. AI Agent Registry                                                        */
/* -------------------------------------------------------------------------- */
export const x_2086130_aict_agent = Table({
    name: 'x_2086130_aict_agent',
    label: 'AI Agent',
    display: 'name',
    audit: true,
    accessibleFrom: 'package_private',
    allowWebServiceAccess: true,
    schema: {
        name: StringColumn({ label: 'Name', maxLength: 100, mandatory: true }),
        agent_id: StringColumn({
            label: 'Agent ID',
            maxLength: 64,
            mandatory: true,
            hint: 'Stable identifier the agent presents to the broker (e.g. EQ-RESEARCH-ASSIST)',
        }),
        description: StringColumn({ label: 'Description', maxLength: 1000 }),
        wall_side: ChoiceColumn({
            label: 'Wall side',
            mandatory: true,
            default: 'public',
            dropdown: 'dropdown_without_none',
            choices: {
                private: { label: 'Private side (IBD / M&A / ECM / DCM)', sequence: 10 },
                public: { label: 'Public side (Sales / Trading / Research)', sequence: 20 },
            },
        }),
        status: ChoiceColumn({
            label: 'Status',
            mandatory: true,
            default: 'active',
            dropdown: 'dropdown_without_none',
            choices: {
                active: { label: 'Active', sequence: 10 },
                quarantined: { label: 'Quarantined', sequence: 20 },
                retired: { label: 'Retired', sequence: 30 },
            },
        }),
        owner: ReferenceColumn({ label: 'Business owner', referenceTable: 'sys_user' }),
        llm_provider: StringColumn({ label: 'LLM provider', maxLength: 60 }),
        llm_model: StringColumn({ label: 'LLM model', maxLength: 80 }),
        daily_token_budget: IntegerColumn({
            label: 'Daily token budget',
            default: 500000,
            hint: 'Total tokens per calendar day before the budget circuit breaker trips. 0 = unlimited.',
        }),
        violation_threshold: IntegerColumn({
            label: 'Violation threshold',
            default: 3,
            hint: 'Barrier violations inside the breaker window that quarantine the agent.',
        }),
        quarantined_at: DateTimeColumn({ label: 'Quarantined at', readOnly: true }),
        quarantine_reason: StringColumn({ label: 'Quarantine reason', maxLength: 500 }),
        released_by: ReferenceColumn({ label: 'Last released by', referenceTable: 'sys_user', readOnly: true }),
    },
    index: [
        { name: 'idx_agent_id', unique: true, element: 'agent_id' },
        { name: 'idx_agent_status', unique: false, element: 'status' },
    ],
})

/* -------------------------------------------------------------------------- */
/* 2. Restricted / Watch List (deal code names, issuers, tickers)              */
/* -------------------------------------------------------------------------- */
export const x_2086130_aict_restricted_entity = Table({
    name: 'x_2086130_aict_restricted_entity',
    label: 'Restricted List Entity',
    display: 'deal_code_name',
    audit: true,
    accessibleFrom: 'package_private',
    allowWebServiceAccess: false,
    schema: {
        deal_code_name: StringColumn({ label: 'Deal code name', maxLength: 80, mandatory: true }),
        issuer_name: StringColumn({ label: 'Issuer name', maxLength: 160, mandatory: true }),
        ticker: StringColumn({ label: 'Ticker', maxLength: 12 }),
        aliases: StringColumn({
            label: 'Aliases',
            maxLength: 1000,
            hint: 'Comma-separated additional terms (counterparty, target nickname, CUSIP/ISIN).',
        }),
        descriptors: StringColumn({
            label: 'Descriptors (indirect references)',
            maxLength: 2000,
            hint: 'Comma-separated paraphrases people use instead of the name, e.g. "the robotics target, Osprey bid". Blocked when found near deal language, flagged otherwise.',
        }),
        semantic_profile: StringColumn({
            label: 'Semantic profile',
            maxLength: 1000,
            hint: 'Plain-language description of the deal WITHOUT names or tickers (sector, what the company does, deal type, counterparties by description). Sent to the semantic classifier model; leave empty to exclude this deal from semantic screening.',
        }),
        list_type: ChoiceColumn({
            label: 'List type',
            mandatory: true,
            default: 'restricted',
            dropdown: 'dropdown_without_none',
            choices: {
                restricted: { label: 'Restricted list (hard block)', sequence: 10 },
                watch: { label: 'Watch list (allow and flag)', sequence: 20 },
            },
        }),
        deal_type: ChoiceColumn({
            label: 'Deal type',
            choices: {
                m_and_a: { label: 'M&A advisory', sequence: 10 },
                ipo: { label: 'IPO', sequence: 20 },
                follow_on: { label: 'Follow-on / block trade', sequence: 30 },
                debt: { label: 'Debt financing', sequence: 40 },
                restructuring: { label: 'Restructuring', sequence: 50 },
            },
        }),
        active: BooleanColumn({ label: 'Active', default: true }),
        effective_from: DateColumn({ label: 'Effective from' }),
        effective_to: DateColumn({ label: 'Effective to' }),
        deal_lead: ReferenceColumn({ label: 'Deal lead', referenceTable: 'sys_user' }),
        notes: StringColumn({ label: 'Private-side advisory notes', maxLength: 4000 }),
    },
    index: [
        { name: 'idx_restricted_active', unique: false, element: ['active', 'list_type'] },
        { name: 'idx_restricted_code', unique: true, element: 'deal_code_name' },
    ],
})

/* -------------------------------------------------------------------------- */
/* 3. Wall Clearance (which side of the information barrier a user sits on)    */
/* -------------------------------------------------------------------------- */
export const x_2086130_aict_wall_clearance = Table({
    name: 'x_2086130_aict_wall_clearance',
    label: 'Wall Clearance',
    display: 'user',
    audit: true,
    accessibleFrom: 'package_private',
    allowWebServiceAccess: false,
    schema: {
        user: ReferenceColumn({ label: 'User', referenceTable: 'sys_user', mandatory: true }),
        wall_side: ChoiceColumn({
            label: 'Wall side',
            mandatory: true,
            default: 'public',
            dropdown: 'dropdown_without_none',
            choices: {
                private: { label: 'Private side', sequence: 10 },
                public: { label: 'Public side', sequence: 20 },
                above_wall: { label: 'Above the wall (Compliance / Legal / Senior Mgmt)', sequence: 30 },
            },
        }),
        active: BooleanColumn({ label: 'Active', default: true }),
        wall_cross_deal: ReferenceColumn({
            label: 'Wall-crossed for deal',
            referenceTable: 'x_2086130_aict_restricted_entity',
            hint: 'Public-side user temporarily brought over the wall for this single deal.',
        }),
        wall_cross_expires: DateTimeColumn({ label: 'Wall-cross expires' }),
        approved_by: ReferenceColumn({ label: 'Approved by', referenceTable: 'sys_user' }),
        justification: StringColumn({ label: 'Justification', maxLength: 1000 }),
    },
    index: [{ name: 'idx_clearance_user', unique: true, element: 'user' }],
})

/* -------------------------------------------------------------------------- */
/* 4. Immutable AI Audit Log                                                   */
/* -------------------------------------------------------------------------- */
export const x_2086130_aict_audit_log = Table({
    name: 'x_2086130_aict_audit_log',
    label: 'AI Audit Log',
    display: 'number',
    audit: false,
    accessibleFrom: 'package_private',
    allowWebServiceAccess: true,
    autoNumber: { prefix: 'SWA', number: 1000, numberOfDigits: 9 },
    schema: {
        number: StringColumn({ label: 'Number', maxLength: 40, readOnly: true }),
        request_id: StringColumn({ label: 'Request ID', maxLength: 64 }),
        agent: ReferenceColumn({ label: 'AI agent', referenceTable: 'x_2086130_aict_agent' }),
        agent_identifier: StringColumn({
            label: 'Agent ID presented',
            maxLength: 64,
            hint: 'Raw identifier supplied by the caller (kept even when the agent is not registered).',
        }),
        user: ReferenceColumn({ label: 'On behalf of user', referenceTable: 'sys_user' }),
        user_wall_side: StringColumn({ label: 'User wall side at request time', maxLength: 20 }),
        direction: ChoiceColumn({
            label: 'Direction',
            default: 'prompt',
            dropdown: 'dropdown_without_none',
            choices: {
                prompt: { label: 'Prompt (user/agent to LLM)', sequence: 10 },
                response: { label: 'Response (LLM to user/agent)', sequence: 20 },
                tool_call: { label: 'Tool / RAG retrieval', sequence: 30 },
            },
        }),
        decision: ChoiceColumn({
            label: 'Decision',
            mandatory: true,
            dropdown: 'dropdown_without_none',
            default: 'allowed',
            choices: {
                allowed: { label: 'Allowed', sequence: 10 },
                flagged: { label: 'Allowed - flagged (watch list)', sequence: 20 },
                redacted: { label: 'Redacted', sequence: 30 },
                blocked: { label: 'Blocked', sequence: 40 },
            },
        }),
        violation_type: ChoiceColumn({
            label: 'Violation type',
            default: 'none',
            dropdown: 'dropdown_without_none',
            choices: {
                none: { label: 'None', sequence: 10 },
                watch_list_hit: { label: 'Watch list hit', sequence: 20 },
                possible_mnpi: { label: 'Possible MNPI (low-confidence match)', sequence: 25 },
                mnpi_wall_breach: { label: 'MNPI information barrier breach', sequence: 30 },
                restricted_ticker: { label: 'Restricted ticker', sequence: 40 },
                agent_quarantined: { label: 'Agent quarantined', sequence: 50 },
                budget_exceeded: { label: 'Token budget exceeded', sequence: 60 },
                unregistered_agent: { label: 'Unregistered agent', sequence: 70 },
                engine_error: { label: 'Policy engine error (fail closed)', sequence: 80 },
            },
        }),
        reason: StringColumn({ label: 'Reason', maxLength: 500 }),
        matched_entity: ReferenceColumn({
            label: 'Matched restricted entity',
            referenceTable: 'x_2086130_aict_restricted_entity',
        }),
        matched_terms: StringColumn({ label: 'Matched terms', maxLength: 1000 }),
        match_method: ChoiceColumn({
            label: 'Match method',
            default: 'none',
            dropdown: 'dropdown_without_none',
            choices: {
                none: { label: 'None', sequence: 10 },
                literal: { label: 'Literal', sequence: 20 },
                normalised: { label: 'Normalised (obfuscation / spacing)', sequence: 30 },
                fuzzy: { label: 'Fuzzy (typo)', sequence: 40 },
                descriptor_context: { label: 'Descriptor near deal language', sequence: 50 },
                descriptor: { label: 'Descriptor only', sequence: 60 },
                semantic: { label: 'Semantic (LLM classifier)', sequence: 70 },
            },
        }),
        match_confidence: IntegerColumn({ label: 'Match confidence (0-100)', default: 0 }),
        semantic_checked: BooleanColumn({
            label: 'Semantic classifier called',
            default: false,
            hint: 'True when this interaction was sent to the semantic classifier model.',
        }),
        content_hash: StringColumn({
            label: 'Content SHA-256',
            maxLength: 64,
            hint: 'Hash of the inspected text. Raw prompts/responses are never persisted.',
        }),
        redacted_excerpt: StringColumn({ label: 'Redacted excerpt', maxLength: 1000 }),
        llm_model: StringColumn({ label: 'LLM model', maxLength: 80 }),
        prompt_tokens: IntegerColumn({ label: 'Prompt tokens', default: 0 }),
        completion_tokens: IntegerColumn({ label: 'Completion tokens', default: 0 }),
        total_tokens: IntegerColumn({ label: 'Total tokens', default: 0 }),
        estimated_cost: DecimalColumn({ label: 'Estimated cost (USD)', default: 0 }),
        evaluation_ms: IntegerColumn({ label: 'Evaluation time (ms)', default: 0 }),
    },
    index: [
        // Drives the circuit-breaker COUNT and the daily token SUM (GlideAggregate)
        { name: 'idx_audit_agent_created', unique: false, element: ['agent', 'sys_created_on'] },
        { name: 'idx_audit_decision', unique: false, element: ['decision', 'violation_type'] },
        { name: 'idx_audit_request', unique: false, element: 'request_id' },
    ],
})
