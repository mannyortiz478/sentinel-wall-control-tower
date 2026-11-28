import { ScriptInclude, Property, CrossScopePrivilege, Record } from '@servicenow/sdk/core'
import { adminRole, complianceOfficerRole } from './roles.now'

/* -------------------------------------------------------------------------- */
/* Script Includes (source lives in src/server, inlined at build time)         */
/* -------------------------------------------------------------------------- */

export const aiControlTowerBroker = ScriptInclude({
    $id: Now.ID['si_ai_control_tower_broker'],
    name: 'AIControlTowerBroker',
    apiName: 'x_2086130_aict.AIControlTowerBroker',
    description:
        'Policy interceptor for AI agents: evaluates prompts/responses against the MNPI wall, writes the immutable audit trail, meters token spend and trips the circuit breakers.',
    active: true,
    // Public so AI Agent Studio tools, Flow actions and other scopes can call the broker;
    // every calling scope must be approved by an administrator first.
    accessibleFrom: 'public',
    callerAccess: 'restriction',
    clientCallable: false,
    script: Now.include('../server/AIControlTowerBroker.js'),
})

export const mnpiWallValidator = ScriptInclude({
    $id: Now.ID['si_mnpi_wall_validator'],
    name: 'MNPIWallValidator',
    apiName: 'x_2086130_aict.MNPIWallValidator',
    description:
        'Resolves user wall clearance and scans text against the restricted / watch lists. Internal to Sentinel-Wall.',
    active: true,
    accessibleFrom: 'package_private',
    clientCallable: false,
    script: Now.include('../server/MNPIWallValidator.js'),
})

export const mnpiSemanticClassifier = ScriptInclude({
    $id: Now.ID['si_mnpi_semantic_classifier'],
    name: 'MNPISemanticClassifier',
    apiName: 'x_2086130_aict.MNPISemanticClassifier',
    description:
        'Optional semantic layer: asks an LLM inside the private-side trust boundary whether text refers to a restricted deal by paraphrase or implication. Internal to Sentinel-Wall.',
    active: true,
    accessibleFrom: 'package_private',
    clientCallable: false,
    script: Now.include('../server/MNPISemanticClassifier.js'),
})

/* -------------------------------------------------------------------------- */
/* System properties read by the server scripts                                */
/* -------------------------------------------------------------------------- */

Property({
    $id: Now.ID['prop_breaker_window_minutes'],
    name: 'x_2086130_aict.breaker.window_minutes',
    type: 'integer',
    value: 60,
    description:
        "Rolling window (minutes) in which barrier violations are counted against an agent's violation threshold.",
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

Property({
    $id: Now.ID['prop_restricted_max_entities'],
    name: 'x_2086130_aict.restricted_list.max_entities',
    type: 'integer',
    value: 1000,
    description: 'Upper bound of restricted/watch list entities loaded per evaluation (governor limit).',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_cost_per_1k_tokens'],
    name: 'x_2086130_aict.cost.usd_per_1k_tokens',
    type: 'string',
    value: '0.0100',
    description: 'Blended USD cost per 1,000 tokens used to estimate spend on audit log entries.',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_match_block_threshold'],
    name: 'x_2086130_aict.match.block_threshold',
    type: 'integer',
    value: 70,
    description:
        'Minimum match confidence (0-100) at which a restricted-list hit is a violation. Below it the interaction is allowed and flagged possible_mnpi. Confidence by method: literal 100, normalised 90, descriptor near deal language 80, fuzzy 75, descriptor only 55.',
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

Property({
    $id: Now.ID['prop_match_fuzzy_enabled'],
    name: 'x_2086130_aict.match.fuzzy_enabled',
    type: 'boolean',
    value: true,
    description: 'Enable typo-tolerant (edit distance) matching of deal code names, issuers, aliases and descriptors.',
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

Property({
    $id: Now.ID['prop_match_deal_lexicon'],
    name: 'x_2086130_aict.match.deal_lexicon',
    type: 'string',
    value:
        'acquisition,acquire,acquirer,takeover,take private,tender offer,merger,bid,bidder,offer price,premium,in play,deal,transaction,exclusivity,signing,announcement,unannounced,ipo,pricing,bookbuild,placement,block trade,sell down,restructuring,forbearance,refinancing,data room,due diligence,fairness opinion,inside,non public,confidential',
    description:
        'Comma-separated deal-language phrases. A descriptor found within 15 words of one of these is treated as a strong (blocking) match.',
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

/* ---- Semantic classifier (all owned by Compliance: they decide what leaves the wall) ---- */

Property({
    $id: Now.ID['prop_semantic_enabled'],
    name: 'x_2086130_aict.semantic.enabled',
    type: 'boolean',
    value: false,
    description:
        'Enable the LLM semantic layer. Screened text and deal Semantic profiles are sent to the classifier endpoint, so enable only once that endpoint is inside the private-side trust boundary (bank tenant, no retention).',
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

Property({
    $id: Now.ID['prop_semantic_mode'],
    name: 'x_2086130_aict.semantic.mode',
    type: 'choicelist',
    choices: ['gated', 'always'],
    value: 'gated',
    description:
        'gated = call the model only when the text contains deal language or a low-confidence lexical hit. always = call it for every interaction where the user/agent is not cleared for at least one profiled deal (highest recall, highest cost and latency).',
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

Property({
    $id: Now.ID['prop_semantic_fail_mode'],
    name: 'x_2086130_aict.semantic.fail_mode',
    type: 'choicelist',
    choices: ['closed', 'open'],
    value: 'closed',
    description:
        'What happens when the classifier times out, errors or returns malformed output. closed = block the interaction. open = fall back to lexical screening only.',
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

Property({
    $id: Now.ID['prop_semantic_model'],
    name: 'x_2086130_aict.semantic.model',
    type: 'string',
    value: '',
    description:
        'Model name sent in the request body. Leave empty when the endpoint URL already selects the deployment (Azure OpenAI style).',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_semantic_endpoint'],
    name: 'x_2086130_aict.semantic.endpoint',
    type: 'string',
    value: '',
    description:
        'Optional per-instance override of the REST Message endpoint (OpenAI-compatible chat-completions URL). Empty = use the endpoint on the REST Message record.',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_semantic_timeout_ms'],
    name: 'x_2086130_aict.semantic.timeout_ms',
    type: 'integer',
    value: 8000,
    description: 'HTTP timeout for the classifier call in milliseconds (1000-30000). A timeout is a failure (see fail_mode).',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_semantic_max_candidates'],
    name: 'x_2086130_aict.semantic.max_candidates',
    type: 'integer',
    value: 40,
    description:
        'Maximum deal profiles sent per call. When more deals qualify, the ones whose profile shares most words with the text are sent.',
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

Property({
    $id: Now.ID['prop_semantic_max_chars'],
    name: 'x_2086130_aict.semantic.max_chars',
    type: 'integer',
    value: 6000,
    description: 'Maximum characters of the screened text sent to the classifier. Chunk longer documents before calling the broker.',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

/* -------------------------------------------------------------------------- */
/* Cross-scope privileges required at runtime                                  */
/* -------------------------------------------------------------------------- */

// MNPIWallValidator / SeedDemoData resolve users (reference display + demo clearances).
CrossScopePrivilege({
    $id: Now.ID['csp_read_sys_user'],
    operation: 'read',
    status: 'allowed',
    targetName: 'sys_user',
    targetScope: 'global',
    targetType: 'sys_db_object',
})

/* -------------------------------------------------------------------------- */
/* Fix script: demo data (run manually, never on production)                   */
/* -------------------------------------------------------------------------- */

export const seedDemoDataFixScript = Record({
    $id: Now.ID['fix_seed_demo_data'],
    table: 'sys_script_fix',
    data: {
        name: 'Sentinel-Wall - Seed Demo Data',
        description:
            'Populates fictional investment-banking demo data (agents, restricted list, wall clearances) and replays sample AI traffic through the broker. Idempotent. Do not run on production.',
        script: Now.include('../server/SeedDemoData.js'),
        record_for_rollback: true,
        unloadable: false,
    },
})
