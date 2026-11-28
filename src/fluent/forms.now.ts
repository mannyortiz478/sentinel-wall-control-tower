import { AnnotationType, Form, List, UiPolicy, default_view } from '@servicenow/sdk/core'

/**
 * Form and list layouts (default view) plus the UI policies that keep the forms
 * honest. Field-level ACLs still decide who can read MNPI fields (matched terms,
 * redacted excerpt, matched entity, wall-cross deal); a field placed on a form
 * here is simply hidden from users those ACLs exclude.
 */

/* ========================================================================== */
/* AI Agent                                                                   */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_agent',
    view: default_view,
    sections: [
        {
            caption: 'Agent',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'name', type: 'table_field' },
                        { field: 'agent_id', type: 'table_field' },
                        { field: 'wall_side', type: 'table_field' },
                        { field: 'owner', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'status', type: 'table_field' },
                        { field: 'llm_provider', type: 'table_field' },
                        { field: 'llm_model', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'description', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Circuit breakers',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['annotation_agent_breakers'],
                            text: 'The agent is quarantined automatically when it reaches its violation threshold inside the breaker window, or uses up its daily token budget. Only a compliance officer can release it.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                    ],
                },
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'daily_token_budget', type: 'table_field' },
                        { field: 'violation_threshold', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'quarantined_at', type: 'table_field' },
                        { field: 'released_by', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'quarantine_reason', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Audit trail',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ type: 'list', listType: '12M', listRef: 'x_2086130_aict_audit_log.agent' }],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_agent',
    view: default_view,
    columns: ['name', 'agent_id', 'wall_side', 'status', 'owner', 'llm_model', 'daily_token_budget', 'quarantined_at'],
})

// Audit entries shown on the agent form
List({
    table: 'x_2086130_aict_audit_log',
    view: default_view,
    parent: 'x_2086130_aict_agent',
    columns: ['number', 'sys_created_on', 'direction', 'decision', 'violation_type', 'match_method', 'total_tokens'],
})

UiPolicy({
    $id: Now.ID['uip_agent_quarantine_fields'],
    table: 'x_2086130_aict_agent',
    shortDescription: 'Show quarantine details only while the agent is quarantined',
    conditions: 'status=quarantined^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    actions: [
        { field: 'quarantined_at', visible: true, readOnly: true },
        { field: 'quarantine_reason', visible: true },
    ],
})

/* ========================================================================== */
/* Restricted List Entity                                                     */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_restricted_entity',
    view: default_view,
    sections: [
        {
            caption: 'Deal',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'deal_code_name', type: 'table_field' },
                        { field: 'issuer_name', type: 'table_field' },
                        { field: 'ticker', type: 'table_field' },
                        { field: 'deal_type', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'list_type', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                        { field: 'effective_from', type: 'table_field' },
                        { field: 'effective_to', type: 'table_field' },
                        { field: 'deal_lead', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Detection terms',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['annotation_entity_terms'],
                            text: 'The code name, issuer, ticker and aliases are matched exactly, through disguised spellings and through typos. Descriptors block only near deal language. The semantic profile goes to the optional LLM classifier, so it must not contain names or tickers.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                        { field: 'aliases', type: 'table_field' },
                        { field: 'descriptors', type: 'table_field' },
                        { field: 'semantic_profile', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Notes',
            content: [
                {
                    layout: 'one-column',
                    elements: [{ field: 'notes', type: 'table_field' }],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_restricted_entity',
    view: default_view,
    columns: ['deal_code_name', 'issuer_name', 'ticker', 'list_type', 'deal_type', 'active', 'effective_to', 'deal_lead'],
})

/* ========================================================================== */
/* Wall Clearance                                                             */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_wall_clearance',
    view: default_view,
    sections: [
        {
            caption: 'Clearance',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'user', type: 'table_field' },
                        { field: 'wall_side', type: 'table_field' },
                        { field: 'active', type: 'table_field' },
                    ],
                    rightElements: [{ field: 'approved_by', type: 'table_field' }],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'justification', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Wall-crossing',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        {
                            type: 'annotation',
                            annotationId: Now.ID['annotation_wall_cross'],
                            text: 'Brings a public-side user over the wall for one deal. A crossing without an expiry is not honoured.',
                            isPlainText: true,
                            annotationType: AnnotationType.Info_Box_Blue,
                        },
                        { field: 'wall_cross_deal', type: 'table_field' },
                        { field: 'wall_cross_expires', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_wall_clearance',
    view: default_view,
    columns: ['user', 'wall_side', 'active', 'wall_cross_deal', 'wall_cross_expires', 'approved_by'],
})

// Private-side and above-the-wall users are already cleared: a crossing means nothing for them.
UiPolicy({
    $id: Now.ID['uip_clearance_wall_cross_public_only'],
    table: 'x_2086130_aict_wall_clearance',
    shortDescription: 'Wall-crossing applies to public-side users only',
    conditions: 'wall_side=public^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    order: 100,
    actions: [
        { field: 'wall_cross_deal', visible: true },
        { field: 'wall_cross_expires', visible: true },
    ],
})

// The validator ignores a crossing with no expiry, so demand one as soon as a deal is chosen.
UiPolicy({
    $id: Now.ID['uip_clearance_wall_cross_expiry'],
    table: 'x_2086130_aict_wall_clearance',
    shortDescription: 'A wall-crossing must have an expiry',
    conditions: 'wall_side=public^wall_cross_dealISNOTEMPTY^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    order: 200,
    actions: [{ field: 'wall_cross_expires', visible: true, mandatory: true }],
})

UiPolicy({
    $id: Now.ID['uip_clearance_hide_expiry_without_deal'],
    table: 'x_2086130_aict_wall_clearance',
    shortDescription: 'Hide the expiry until a deal is selected',
    conditions: 'wall_cross_dealISEMPTY^EQ',
    onLoad: true,
    reverseIfFalse: false,
    global: true,
    active: true,
    order: 300,
    actions: [{ field: 'wall_cross_expires', visible: false, mandatory: false }],
})

/* ========================================================================== */
/* AI Audit Log (read-only: write/delete ACLs deny everyone)                  */
/* ========================================================================== */

Form({
    table: 'x_2086130_aict_audit_log',
    view: default_view,
    sections: [
        {
            caption: 'Decision',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'number', type: 'table_field' },
                        { field: 'decision', type: 'table_field' },
                        { field: 'violation_type', type: 'table_field' },
                        { field: 'direction', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'sys_created_on', type: 'table_field' },
                        { field: 'agent', type: 'table_field' },
                        { field: 'agent_identifier', type: 'table_field' },
                        { field: 'user', type: 'table_field' },
                        { field: 'user_wall_side', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'reason', type: 'table_field' }],
                },
            ],
        },
        {
            caption: 'Detection',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'match_method', type: 'table_field' },
                        { field: 'match_confidence', type: 'table_field' },
                        { field: 'semantic_checked', type: 'table_field' },
                    ],
                    rightElements: [{ field: 'matched_entity', type: 'table_field' }],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'matched_terms', type: 'table_field' },
                        { field: 'redacted_excerpt', type: 'table_field' },
                        { field: 'content_hash', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Usage',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'llm_model', type: 'table_field' },
                        { field: 'prompt_tokens', type: 'table_field' },
                        { field: 'completion_tokens', type: 'table_field' },
                        { field: 'total_tokens', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'estimated_cost', type: 'table_field' },
                        { field: 'evaluation_ms', type: 'table_field' },
                        { field: 'request_id', type: 'table_field' },
                    ],
                },
            ],
        },
    ],
})

List({
    table: 'x_2086130_aict_audit_log',
    view: default_view,
    columns: [
        'number',
        'sys_created_on',
        'agent',
        'user',
        'direction',
        'decision',
        'violation_type',
        'match_method',
        'match_confidence',
        'total_tokens',
    ],
})

// Only violations carry an excerpt and only matches carry detection detail.
UiPolicy({
    $id: Now.ID['uip_audit_hide_empty_detection'],
    table: 'x_2086130_aict_audit_log',
    shortDescription: 'Hide detection fields on rows with no match',
    conditions: 'match_method=none^EQ',
    onLoad: true,
    reverseIfFalse: true,
    global: true,
    active: true,
    actions: [
        { field: 'match_confidence', visible: false },
        { field: 'matched_entity', visible: false },
        { field: 'matched_terms', visible: false },
        { field: 'redacted_excerpt', visible: false },
    ],
})
