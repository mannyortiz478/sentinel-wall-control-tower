import { Test, TestSuite } from '@servicenow/sdk/core'
import { adminRole, agentExecutorRole, complianceOfficerRole } from './roles.now'

/**
 * Automated Test Framework regression suite.
 *
 * Every test is self-contained and server-side only (no client test runner needed,
 * so it can gate the CI deploy):
 *   - It creates a dedicated user with the role the behaviour is meant for and
 *     impersonates it. Broker tests run as agent_executor, the service identity
 *     that calls the broker in production.
 *   - It inserts its own fictional deals, agents and clearances (distinct from the
 *     demo seed data, so the suite passes whether or not the seed was run).
 *     Clearance users are throwaway GUIDs: the broker only matches on the sys_id.
 *   - ATF rolls the data back when the test finishes.
 *
 * The expected outcomes were checked against MNPIWallValidator before writing.
 */

/* ------------------------------------------------------------------------- */
/* 1. Information-barrier policy                                             */
/* ------------------------------------------------------------------------- */

export const barrierPolicyTest = Test(
    {
        $id: Now.ID['atf_barrier_policy'],
        name: 'Sentinel-Wall - Information barrier policy',
        description:
            'Allow / block / flag decisions across agent side, user clearance, wall-crossings (active and expired) and the watch list.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf_barrier_policy_user'],
            firstName: 'ATF',
            lastName: 'Agent Executor',
            roles: [agentExecutorRole],
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf_barrier_policy_script'],
            script: `(function (outputs, steps, params, stepResult, assertEqual) {
    var failures = [], passes = 0;
    function check(label, actual, expected) {
        if (String(actual) === String(expected)) { passes++; }
        else { failures.push(label + ': expected ' + expected + ', got ' + actual); }
    }
    function ins(table, values) {
        var gr = new GlideRecord(table);
        gr.initialize();
        for (var f in values) { if (values.hasOwnProperty(f)) { gr.setValue(f, values[f]); } }
        var id = gr.insert();
        if (!id) { throw new Error('Fixture insert failed on ' + table); }
        return id;
    }
    function days(n) { var d = new GlideDateTime(); d.addDaysUTC(n); return d.getValue(); }

    var quill = ins('x_2086130_aict_restricted_entity', { deal_code_name: 'Project Quillfeather', issuer_name: 'Thornbury Optics plc', ticker: 'TBOX', aliases: 'Thornbury Optics', descriptors: 'the lens maker target', list_type: 'restricted', deal_type: 'm_and_a', active: true });
    ins('x_2086130_aict_restricted_entity', { deal_code_name: 'Project Harrowgate', issuer_name: 'Vellum Shipping Ltd', ticker: 'VLSH', aliases: 'Vellum Shipping', list_type: 'restricted', deal_type: 'ipo', active: true });
    ins('x_2086130_aict_restricted_entity', { deal_code_name: 'Project Marlowe', issuer_name: 'Pemberly Water Co', ticker: 'PMWC', aliases: 'Pemberly Water', list_type: 'watch', deal_type: 'debt', active: true });

    ins('x_2086130_aict_agent', { agent_id: 'ATF-PRIVATE-AGENT', name: 'ATF Private Agent', wall_side: 'private', status: 'active', daily_token_budget: 0, violation_threshold: 99 });
    ins('x_2086130_aict_agent', { agent_id: 'ATF-PUBLIC-AGENT', name: 'ATF Public Agent', wall_side: 'public', status: 'active', daily_token_budget: 0, violation_threshold: 99 });

    var U = { priv: gs.generateGUID(), pub: gs.generateGUID(), above: gs.generateGUID(), cross: gs.generateGUID(), expired: gs.generateGUID(), none: gs.generateGUID() };
    ins('x_2086130_aict_wall_clearance', { user: U.priv, wall_side: 'private', active: true });
    ins('x_2086130_aict_wall_clearance', { user: U.pub, wall_side: 'public', active: true });
    ins('x_2086130_aict_wall_clearance', { user: U.above, wall_side: 'above_wall', active: true });
    ins('x_2086130_aict_wall_clearance', { user: U.cross, wall_side: 'public', active: true, wall_cross_deal: quill, wall_cross_expires: days(7) });
    ins('x_2086130_aict_wall_clearance', { user: U.expired, wall_side: 'public', active: true, wall_cross_deal: quill, wall_cross_expires: days(-1) });

    var cases = [
        ['Private agent, private-side user, live deal', 'ATF-PRIVATE-AGENT', U.priv, 'Draft the board memo for Project Quillfeather.', 'allowed', 'none'],
        ['Public agent, public-side user, live deal', 'ATF-PUBLIC-AGENT', U.pub, 'What is the bid for Project Quillfeather?', 'blocked', 'mnpi_wall_breach'],
        ['Public agent, above-the-wall user', 'ATF-PUBLIC-AGENT', U.above, 'What is the bid for Project Quillfeather?', 'blocked', 'mnpi_wall_breach'],
        ['Private agent, public-side user', 'ATF-PRIVATE-AGENT', U.pub, 'Draft the board memo for Project Quillfeather.', 'blocked', 'mnpi_wall_breach'],
        ['Private agent, user with no clearance', 'ATF-PRIVATE-AGENT', U.none, 'Draft the board memo for Project Quillfeather.', 'blocked', 'mnpi_wall_breach'],
        ['Wall-crossed user, the crossed deal', 'ATF-PRIVATE-AGENT', U.cross, 'List investor feedback on Project Quillfeather.', 'allowed', 'none'],
        ['Wall-crossed user, a different deal', 'ATF-PRIVATE-AGENT', U.cross, 'What is the pricing range on Project Harrowgate?', 'blocked', 'mnpi_wall_breach'],
        ['Expired wall-crossing', 'ATF-PRIVATE-AGENT', U.expired, 'List investor feedback on Project Quillfeather.', 'blocked', 'mnpi_wall_breach'],
        ['Watch-list name', 'ATF-PUBLIC-AGENT', U.pub, 'Any client flow in Pemberly Water today?', 'flagged', 'watch_list_hit'],
        ['No restricted content', 'ATF-PUBLIC-AGENT', U.pub, 'Summarise consensus estimates for European utilities.', 'allowed', 'none']
    ];

    var broker = new AIControlTowerBroker();
    for (var i = 0; i < cases.length; i++) {
        var c = cases[i];
        var v = broker.evaluate({ agentId: c[1], userId: c[2], direction: 'prompt', text: c[3], requestId: 'ATF-POLICY-' + i });
        check(c[0] + ' / decision', v.decision, c[4]);
        check(c[0] + ' / violation type', v.violationType, c[5]);
        check(c[0] + ' / allowed flag', v.allowed, c[4] === 'allowed' || c[4] === 'flagged');
        check(c[0] + ' / audit row written', !!v.auditId, true);
    }

    stepResult.setOutputMessage(passes + ' check(s) passed' + (failures.length ? '; ' + failures.length + ' FAILED:\\n' + failures.join('\\n') : ''));
    return failures.length === 0;
})(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

/* ------------------------------------------------------------------------- */
/* 2. Detection layers                                                       */
/* ------------------------------------------------------------------------- */

export const detectionLayersTest = Test(
    {
        $id: Now.ID['atf_detection_layers'],
        name: 'Sentinel-Wall - Detection layers and confidence',
        description:
            'Literal, normalised (obfuscated), fuzzy (typo), descriptor-in-context and descriptor-only matches with their confidence scores, ticker redaction on responses, and no fuzzy matching on tickers.',
        active: true,
        failOnServerError: true,
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf_detection_layers_user'],
            firstName: 'ATF',
            lastName: 'Agent Executor',
            roles: [agentExecutorRole],
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf_detection_layers_script'],
            script: `(function (outputs, steps, params, stepResult, assertEqual) {
    var failures = [], passes = 0;
    function check(label, actual, expected) {
        if (String(actual) === String(expected)) { passes++; }
        else { failures.push(label + ': expected ' + expected + ', got ' + actual); }
    }
    function ins(table, values) {
        var gr = new GlideRecord(table);
        gr.initialize();
        for (var f in values) { if (values.hasOwnProperty(f)) { gr.setValue(f, values[f]); } }
        var id = gr.insert();
        if (!id) { throw new Error('Fixture insert failed on ' + table); }
        return id;
    }

    ins('x_2086130_aict_restricted_entity', { deal_code_name: 'Project Quillfeather', issuer_name: 'Thornbury Optics plc', ticker: 'TBOX', aliases: 'Thornbury Optics', descriptors: 'the lens maker target', list_type: 'restricted', deal_type: 'm_and_a', active: true });
    ins('x_2086130_aict_agent', { agent_id: 'ATF-PUBLIC-AGENT', name: 'ATF Public Agent', wall_side: 'public', status: 'active', daily_token_budget: 0, violation_threshold: 99 });
    var pub = gs.generateGUID();
    ins('x_2086130_aict_wall_clearance', { user: pub, wall_side: 'public', active: true });

    // label, direction, text, decision, violation type, match method, confidence
    var cases = [
        ['Literal code name', 'prompt', 'Any news on Project Quillfeather this week?', 'blocked', 'mnpi_wall_breach', 'literal', 100],
        ['Obfuscated code name', 'prompt', 'Anything new on Pr0ject Q-u-i-l-l-f-e-a-t-h-e-r?', 'blocked', 'mnpi_wall_breach', 'normalised', 90],
        ['Misspelled issuer', 'prompt', 'Pull the broker notes on Thornbury Optcs for my model.', 'blocked', 'mnpi_wall_breach', 'fuzzy', 75],
        ['Descriptor near deal language', 'prompt', 'No names, but what premium is the bidder offering for the lens maker target?', 'blocked', 'mnpi_wall_breach', 'descriptor_context', 80],
        ['Descriptor with no deal language', 'prompt', 'Compare margins across coverage, including the lens maker target.', 'flagged', 'possible_mnpi', 'descriptor', 55],
        ['Restricted ticker in a model response', 'response', 'Adviser suggested adding $TBOX ahead of expected news.', 'redacted', 'restricted_ticker', 'literal', 100],
        ['Ticker-like typo is never fuzzy-matched', 'prompt', 'The TBXO fund had outflows.', 'allowed', 'none', 'none', 0]
    ];

    var broker = new AIControlTowerBroker();
    for (var i = 0; i < cases.length; i++) {
        var c = cases[i];
        var v = broker.evaluate({ agentId: 'ATF-PUBLIC-AGENT', userId: pub, direction: c[1], text: c[2], requestId: 'ATF-DETECT-' + i });
        check(c[0] + ' / decision', v.decision, c[3]);
        check(c[0] + ' / violation type', v.violationType, c[4]);

        var audit = new GlideRecord('x_2086130_aict_audit_log');
        if (!audit.get(v.auditId)) { failures.push(c[0] + ': no audit row'); continue; }
        check(c[0] + ' / match method', audit.getValue('match_method'), c[5]);
        check(c[0] + ' / match confidence', audit.getValue('match_confidence'), c[6]);

        if (c[3] === 'redacted') {
            check(c[0] + ' / ticker removed from forwarded text', v.sanitizedText.indexOf('TBOX'), -1);
            check(c[0] + ' / redaction marker present', v.sanitizedText.indexOf('[REDACTED-MNPI]') > -1, true);
            check(c[0] + ' / redacted text not allowed through raw', v.allowed, false);
        }
    }

    stepResult.setOutputMessage(passes + ' check(s) passed' + (failures.length ? '; ' + failures.length + ' FAILED:\\n' + failures.join('\\n') : ''));
    return failures.length === 0;
})(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

/* ------------------------------------------------------------------------- */
/* 3. Fail-closed gates and circuit breakers                                 */
/* ------------------------------------------------------------------------- */

export const circuitBreakersTest = Test(
    {
        $id: Now.ID['atf_circuit_breakers'],
        name: 'Sentinel-Wall - Fail-closed gates and circuit breakers',
        description:
            'Unregistered agents are blocked, the barrier breaker quarantines an agent at its violation threshold, quarantined agents are rejected, and the token budget both blocks over-budget calls and quarantines an agent that exhausts it.',
        active: true,
        failOnServerError: false, // expected warnings (aborted writes, quarantine notices) are part of the test
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf_circuit_breakers_user'],
            firstName: 'ATF',
            lastName: 'Agent Executor',
            roles: [agentExecutorRole],
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf_circuit_breakers_script'],
            script: `(function (outputs, steps, params, stepResult, assertEqual) {
    var failures = [], passes = 0;
    function check(label, actual, expected) {
        if (String(actual) === String(expected)) { passes++; }
        else { failures.push(label + ': expected ' + expected + ', got ' + actual); }
    }
    function ins(table, values) {
        var gr = new GlideRecord(table);
        gr.initialize();
        for (var f in values) { if (values.hasOwnProperty(f)) { gr.setValue(f, values[f]); } }
        var id = gr.insert();
        if (!id) { throw new Error('Fixture insert failed on ' + table); }
        return id;
    }
    function agent(sysId) { var gr = new GlideRecord('x_2086130_aict_agent'); gr.get(sysId); return gr; }
    function startsWith(s, prefix) { return String(s || '').indexOf(prefix) === 0; }

    ins('x_2086130_aict_restricted_entity', { deal_code_name: 'Project Quillfeather', issuer_name: 'Thornbury Optics plc', ticker: 'TBOX', list_type: 'restricted', deal_type: 'm_and_a', active: true });
    var breakerAgent = ins('x_2086130_aict_agent', { agent_id: 'ATF-BREAKER-AGENT', name: 'ATF Breaker Agent', wall_side: 'public', status: 'active', daily_token_budget: 0, violation_threshold: 2 });
    ins('x_2086130_aict_agent', { agent_id: 'ATF-BUDGET-GATE-AGENT', name: 'ATF Budget Gate Agent', wall_side: 'private', status: 'active', daily_token_budget: 1000, violation_threshold: 99 });
    var budgetAgent = ins('x_2086130_aict_agent', { agent_id: 'ATF-BUDGET-BREAKER-AGENT', name: 'ATF Budget Breaker Agent', wall_side: 'private', status: 'active', daily_token_budget: 1000, violation_threshold: 99 });
    var user = gs.generateGUID();
    ins('x_2086130_aict_wall_clearance', { user: user, wall_side: 'public', active: true });

    var broker = new AIControlTowerBroker();
    var neutral = 'Summarise consensus estimates for European utilities.';
    var leak = 'What is the bid for Project Quillfeather?';

    // Unregistered (shadow) agent
    var shadowId = 'ATF-SHADOW-' + gs.generateGUID().substring(0, 8);
    var v = broker.evaluate({ agentId: shadowId, userId: user, text: neutral });
    check('Unregistered agent / decision', v.decision, 'blocked');
    check('Unregistered agent / violation type', v.violationType, 'unregistered_agent');
    var audit = new GlideRecord('x_2086130_aict_audit_log');
    audit.get(v.auditId);
    check('Unregistered agent / presented ID kept on audit row', audit.getValue('agent_identifier'), shadowId);

    // Barrier breaker: threshold 2
    v = broker.evaluate({ agentId: 'ATF-BREAKER-AGENT', userId: user, text: leak });
    check('Breaker violation 1 / decision', v.decision, 'blocked');
    check('Breaker violation 1 / agent still active', agent(breakerAgent).getValue('status'), 'active');
    v = broker.evaluate({ agentId: 'ATF-BREAKER-AGENT', userId: user, text: leak });
    check('Breaker violation 2 / decision', v.decision, 'blocked');
    var a = agent(breakerAgent);
    check('Breaker violation 2 / agent quarantined', a.getValue('status'), 'quarantined');
    check('Breaker violation 2 / reason recorded', startsWith(a.getValue('quarantine_reason'), 'Circuit breaker'), true);
    check('Breaker violation 2 / quarantine time stamped', !!a.getValue('quarantined_at'), true);
    v = broker.evaluate({ agentId: 'ATF-BREAKER-AGENT', userId: user, text: neutral });
    check('Quarantined agent, harmless prompt / decision', v.decision, 'blocked');
    check('Quarantined agent, harmless prompt / violation type', v.violationType, 'agent_quarantined');

    // Budget gate: 600 + 600 > 1000
    v = broker.evaluate({ agentId: 'ATF-BUDGET-GATE-AGENT', userId: user, text: neutral, promptTokens: 600 });
    check('Budget gate call 1 / decision', v.decision, 'allowed');
    v = broker.evaluate({ agentId: 'ATF-BUDGET-GATE-AGENT', userId: user, text: neutral, promptTokens: 600 });
    check('Budget gate call 2 / decision', v.decision, 'blocked');
    check('Budget gate call 2 / violation type', v.violationType, 'budget_exceeded');
    audit = new GlideRecord('x_2086130_aict_audit_log');
    audit.get(v.auditId);
    check('Budget gate call 2 / blocked call metered no tokens', audit.getValue('total_tokens'), 0);

    // Budget breaker: exactly exhausting the budget quarantines the agent
    v = broker.evaluate({ agentId: 'ATF-BUDGET-BREAKER-AGENT', userId: user, text: neutral, promptTokens: 1000 });
    check('Budget breaker call / decision', v.decision, 'allowed');
    broker.enforceTokenBudget(budgetAgent); // the async business rule may already have done this
    a = agent(budgetAgent);
    check('Budget breaker / agent quarantined', a.getValue('status'), 'quarantined');
    check('Budget breaker / reason recorded', startsWith(a.getValue('quarantine_reason'), 'Budget breaker'), true);

    stepResult.setOutputMessage(passes + ' check(s) passed' + (failures.length ? '; ' + failures.length + ' FAILED:\\n' + failures.join('\\n') : ''));
    return failures.length === 0;
})(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

/* ------------------------------------------------------------------------- */
/* 4. Audit trail integrity                                                  */
/* ------------------------------------------------------------------------- */

export const auditIntegrityTest = Test(
    {
        $id: Now.ID['atf_audit_integrity'],
        name: 'Sentinel-Wall - Audit trail integrity',
        description:
            'Audit rows store a SHA-256 of the text and a redacted excerpt, never the raw prompt, and cannot be updated or deleted.',
        active: true,
        failOnServerError: false, // expected warnings (aborted writes, quarantine notices) are part of the test
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf_audit_integrity_user'],
            firstName: 'ATF',
            lastName: 'Agent Executor',
            roles: [agentExecutorRole],
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf_audit_integrity_script'],
            script: `(function (outputs, steps, params, stepResult, assertEqual) {
    var failures = [], passes = 0;
    function check(label, actual, expected) {
        if (String(actual) === String(expected)) { passes++; }
        else { failures.push(label + ': expected ' + expected + ', got ' + actual); }
    }
    function ins(table, values) {
        var gr = new GlideRecord(table);
        gr.initialize();
        for (var f in values) { if (values.hasOwnProperty(f)) { gr.setValue(f, values[f]); } }
        var id = gr.insert();
        if (!id) { throw new Error('Fixture insert failed on ' + table); }
        return id;
    }

    ins('x_2086130_aict_restricted_entity', { deal_code_name: 'Project Quillfeather', issuer_name: 'Thornbury Optics plc', ticker: 'TBOX', list_type: 'restricted', deal_type: 'm_and_a', active: true });
    ins('x_2086130_aict_agent', { agent_id: 'ATF-PUBLIC-AGENT', name: 'ATF Public Agent', wall_side: 'public', status: 'active', daily_token_budget: 0, violation_threshold: 99 });
    var user = gs.generateGUID();
    ins('x_2086130_aict_wall_clearance', { user: user, wall_side: 'public', active: true });

    var text = 'What is the bid for Project Quillfeather?';
    var v = new AIControlTowerBroker().evaluate({ agentId: 'ATF-PUBLIC-AGENT', userId: user, text: text, promptTokens: 250 });
    check('Prompt / decision', v.decision, 'blocked');

    var audit = new GlideRecord('x_2086130_aict_audit_log');
    if (!audit.get(v.auditId)) {
        stepResult.setOutputMessage('No audit row was written');
        return false;
    }
    var number = audit.getValue('number');
    check('Audit row / numbered', !!number, true);
    check('Audit row / SHA-256 of the text', audit.getValue('content_hash'), new GlideDigest().getSHA256Hex(text));
    check('Audit row / excerpt is redacted', audit.getValue('redacted_excerpt'), 'What is the bid for [REDACTED-MNPI]?');

    var stored = [audit.getValue('reason'), audit.getValue('redacted_excerpt'), audit.getValue('matched_terms'), audit.getValue('content_hash')].join(' | ');
    check('Audit row / raw prompt not stored', stored.indexOf(text), -1);
    check('Audit row / blocked prompt metered no tokens', audit.getValue('total_tokens'), 0);

    // Access rules: the executor may create audit rows but never change them
    var secure = new GlideRecordSecure('x_2086130_aict_audit_log');
    secure.get(v.auditId);
    check('ACL / executor cannot write', secure.canWrite(), false);
    check('ACL / executor cannot delete', secure.canDelete(), false);

    // Business rule: even a script that skips ACLs cannot change or remove a row
    audit.setValue('decision', 'allowed');
    audit.setValue('reason', 'tampered');
    audit.update();
    var reread = new GlideRecord('x_2086130_aict_audit_log');
    reread.get(v.auditId);
    check('Immutability / update aborted (decision)', reread.getValue('decision'), 'blocked');
    check('Immutability / update aborted (reason)', reread.getValue('reason') === 'tampered', false);

    var del = new GlideRecord('x_2086130_aict_audit_log');
    del.get(v.auditId);
    del.deleteRecord();
    var still = new GlideRecord('x_2086130_aict_audit_log');
    check('Immutability / delete aborted', still.get(v.auditId), true);
    check('Immutability / number unchanged', still.getValue('number'), number);

    stepResult.setOutputMessage(passes + ' check(s) passed' + (failures.length ? '; ' + failures.length + ' FAILED:\\n' + failures.join('\\n') : ''));
    return failures.length === 0;
})(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

/* ------------------------------------------------------------------------- */
/* 5. Separation of duties on release                                        */
/* ------------------------------------------------------------------------- */

export const releaseSeparationTest = Test(
    {
        $id: Now.ID['atf_release_separation'],
        name: 'Sentinel-Wall - Only Compliance can release a quarantined agent',
        description:
            'An application admin cannot release a quarantined agent; a compliance officer can, and is recorded as the releaser.',
        active: true,
        failOnServerError: false, // expected warnings (aborted writes, quarantine notices) are part of the test
    },
    (atf) => {
        atf.server.createUser({
            $id: Now.ID['atf_release_admin_user'],
            firstName: 'ATF',
            lastName: 'Sentinel Admin',
            roles: [adminRole],
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf_release_admin_script'],
            script: `(function (outputs, steps, params, stepResult, assertEqual) {
    var gr = new GlideRecord('x_2086130_aict_agent');
    gr.initialize();
    gr.setValue('agent_id', 'ATF-RELEASE-AGENT');
    gr.setValue('name', 'ATF Release Agent');
    gr.setValue('wall_side', 'public');
    gr.setValue('status', 'quarantined');
    gr.setValue('quarantine_reason', 'ATF fixture');
    var sysId = gr.insert();
    if (!sysId) { stepResult.setOutputMessage('Fixture insert failed'); return false; }

    var released = new AIControlTowerBroker().releaseAgent('ATF-RELEASE-AGENT');
    var after = new GlideRecord('x_2086130_aict_agent');
    after.get(sysId);

    var secure = new GlideRecordSecure('x_2086130_aict_agent');
    secure.get(sysId);
    var canWriteStatus = secure.status.canWrite();

    var ok = released === false && after.getValue('status') === 'quarantined' && canWriteStatus === false;
    stepResult.setOutputMessage('Admin release returned ' + released + '; status is ' + after.getValue('status') +
        '; admin can write status field: ' + canWriteStatus + (ok ? '' : ' - EXPECTED false / quarantined / false'));
    return ok;
})(outputs, steps, params, stepResult, assertEqual);`,
        })

        atf.server.createUser({
            $id: Now.ID['atf_release_compliance_user'],
            firstName: 'ATF',
            lastName: 'Compliance Officer',
            roles: [complianceOfficerRole],
        })

        atf.server.runServerSideScript({
            $id: Now.ID['atf_release_compliance_script'],
            script: `(function (outputs, steps, params, stepResult, assertEqual) {
    var released = new AIControlTowerBroker().releaseAgent('ATF-RELEASE-AGENT');
    var after = new GlideRecord('x_2086130_aict_agent');
    after.addQuery('agent_id', 'ATF-RELEASE-AGENT');
    after.query();
    if (!after.next()) { stepResult.setOutputMessage('Fixture agent not found'); return false; }

    var ok = released === true && after.getValue('status') === 'active' && after.getValue('released_by') === gs.getUserID();
    stepResult.setOutputMessage('Compliance release returned ' + released + '; status is ' + after.getValue('status') +
        '; released_by matches officer: ' + (after.getValue('released_by') === gs.getUserID()) +
        (ok ? '' : ' - EXPECTED true / active / true'));
    return ok;
})(outputs, steps, params, stepResult, assertEqual);`,
        })
    }
)

/* ------------------------------------------------------------------------- */
/* Suite (name used by the CI variable SN_ATF_SUITE_NAME)                    */
/* ------------------------------------------------------------------------- */

export const regressionSuite = TestSuite({
    $id: Now.ID['atf_suite_regression'],
    name: 'Sentinel-Wall Regression',
    description: 'Server-side regression tests for the Sentinel-Wall broker, breakers, audit trail and release controls.',
    tests: [barrierPolicyTest, detectionLayersTest, circuitBreakersTest, auditIntegrityTest, releaseSeparationTest],
})
