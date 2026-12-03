/**
 * AIControlTowerBroker
 * -----------------------------------------------------------------------------
 * Policy interceptor that sits between ServiceNow AI agents and external LLMs /
 * platform tools. Every prompt, response and tool/RAG payload is routed through
 * evaluate() BEFORE it crosses the boundary.
 *
 *   var verdict = new x_2086130_aict.AIControlTowerBroker().evaluate({
 *       agentId: 'EQ-RESEARCH-ASSIST',      // x_2086130_aict_agent.agent_id
 *       userId: gs.getUserID(),             // human the agent acts on behalf of
 *       direction: 'prompt',                // prompt | response | tool_call
 *       text: promptText,
 *       requestId: correlationId,           // optional
 *       model: 'gpt-4o',                    // optional
 *       promptTokens: 812,                  // optional usage metering
 *       completionTokens: 0
 *   });
 *   if (!verdict.allowed) { ...do not call the LLM / do not return the text... }
 *
 * Guarantees
 *   - Fail closed: any engine error returns allowed = false.
 *   - Raw prompts/responses are never persisted - only a SHA-256 and, for
 *     violations, a redacted excerpt.
 *   - Every barrier violation lands on a Control Room breach case (BreachCaseManager);
 *     repeat breaches by one agent on one deal share the open case.
 *   - Matching is layered (literal, obfuscation, typo, curated paraphrase and an
 *     optional LLM semantic classifier) - see MNPIWallValidator. Low-confidence hits are allowed but flagged
 *     'possible_mnpi' for Control Room review; they do not count towards the breaker.
 *   - Constant query count per evaluate(): agent (1) + budget SUM (1) +
 *     clearance (1) + wall-crossings (0-1) + restricted list (1) + audit insert (1).
 *     Barrier violations add the breach case lookup and write (2, +1 when a case
 *     opens). No query in a loop.
 *     Plus at most one outbound model call when the semantic layer is enabled.
 *
 * Circuit breakers
 *   - Barrier breaker : handleBreach()        - sync, after-insert business rule
 *   - Budget breaker  : enforceTokenBudget()  - async business rule
 *   Both quarantine the agent; a quarantined agent is rejected at step 1 of
 *   evaluate() until a compliance officer releases it.
 *
 * Scope: x_2086130_aict   Access: public (caller restriction)
 */
var AIControlTowerBroker = Class.create();

AIControlTowerBroker.TABLE_AGENT = 'x_2086130_aict_agent';
AIControlTowerBroker.TABLE_AUDIT = 'x_2086130_aict_audit_log';

AIControlTowerBroker.EVENT = {
    MNPI_BREACH: 'x_2086130_aict.mnpi.breach',
    BUDGET_EXCEEDED: 'x_2086130_aict.budget.exceeded'
};

AIControlTowerBroker.DECISION = {
    ALLOWED: 'allowed',
    FLAGGED: 'flagged',
    REDACTED: 'redacted',
    BLOCKED: 'blocked'
};

AIControlTowerBroker.BARRIER_VIOLATIONS = 'mnpi_wall_breach,restricted_ticker';
AIControlTowerBroker.DIRECTIONS = { prompt: true, response: true, tool_call: true };
AIControlTowerBroker.EXCERPT_LENGTH = 400;

AIControlTowerBroker.prototype = {

    initialize: function () {
        this.validator = new MNPIWallValidator();

        var windowMinutes = parseInt(gs.getProperty('x_2086130_aict.breaker.window_minutes', '60'), 10);
        this.windowMinutes = (isNaN(windowMinutes) || windowMinutes < 1) ? 60 : windowMinutes;

        var cost = parseFloat(gs.getProperty('x_2086130_aict.cost.usd_per_1k_tokens', '0.01'));
        this.costPer1kTokens = isNaN(cost) ? 0 : cost;
    },

    /* ====================================================================== */
    /* Public API                                                             */
    /* ====================================================================== */

    /**
     * Evaluate one AI interaction against the control-tower policies and audit it.
     *
     * @param {Object} request see header
     * @returns {{allowed: boolean, decision: string, violationType: string, reason: string,
     *            sanitizedText: string, auditId: string, auditNumber: string, agentStatus: string}}
     */
    evaluate: function (request) {
        var started = new Date().getTime();
        var ctx = this._normalise(request);
        var outcome;

        try {
            outcome = this._decide(ctx);
        } catch (e) {
            // Fail closed: an interceptor that errors open is not a control.
            gs.error('[Sentinel-Wall] Policy engine error for agent ' + ctx.agentId + ': ' + e);
            outcome = this._outcome(AIControlTowerBroker.DECISION.BLOCKED, 'engine_error',
                'Policy engine error - request blocked (fail closed)');
        }

        outcome.evaluationMs = new Date().getTime() - started;
        var audit = this._writeAudit(ctx, outcome);

        var allowed = outcome.decision === AIControlTowerBroker.DECISION.ALLOWED ||
            outcome.decision === AIControlTowerBroker.DECISION.FLAGGED;

        return {
            allowed: allowed,
            decision: outcome.decision,
            violationType: outcome.violationType,
            reason: outcome.reason,
            // Callers may forward sanitizedText when decision === 'redacted'; never when 'blocked'.
            sanitizedText: outcome.decision === AIControlTowerBroker.DECISION.BLOCKED ? '' : outcome.sanitizedText,
            auditId: audit.sysId,
            auditNumber: audit.number,
            agentStatus: ctx.agent ? ctx.agent.status : 'unregistered'
        };
    },

    /**
     * Barrier circuit breaker. Called synchronously by the after-insert business
     * rule on audit entries that record a barrier violation.
     * Fires the compliance breach event, then quarantines the agent when the
     * number of violations inside the rolling window reaches its threshold.
     *
     * @param {GlideRecord} auditGr the audit entry just inserted
     * @returns {boolean} true when the agent was quarantined by this call
     */
    handleBreach: function (auditGr) {
        var agentId = auditGr.getValue('agent');

        gs.eventQueue(AIControlTowerBroker.EVENT.MNPI_BREACH, auditGr, agentId, auditGr.getValue('violation_type'));

        if (!agentId) {
            return false;
        }

        var agentGr = new GlideRecord(AIControlTowerBroker.TABLE_AGENT);
        if (!agentGr.get(agentId) || agentGr.getValue('status') !== 'active') {
            return false; // unknown, retired or already quarantined
        }

        var threshold = parseInt(agentGr.getValue('violation_threshold'), 10);
        if (isNaN(threshold) || threshold < 1) {
            threshold = 1; // zero tolerance when misconfigured
        }

        var violations = this._countRecentViolations(agentId);
        if (violations < threshold) {
            return false;
        }

        return this._quarantine(agentGr,
            'Circuit breaker: ' + violations + ' information-barrier violation(s) within ' +
            this.windowMinutes + ' min (threshold ' + threshold + '). Last: ' + auditGr.getValue('number'));
    },

    /**
     * Budget circuit breaker. Called by the async business rule after a metered
     * audit entry is written.
     *
     * @param {string} agentSysId
     * @returns {boolean} true when the agent was quarantined by this call
     */
    enforceTokenBudget: function (agentSysId) {
        if (!agentSysId) {
            return false;
        }

        var agentGr = new GlideRecord(AIControlTowerBroker.TABLE_AGENT);
        if (!agentGr.get(agentSysId) || agentGr.getValue('status') !== 'active') {
            return false;
        }

        var budget = parseInt(agentGr.getValue('daily_token_budget'), 10);
        if (isNaN(budget) || budget <= 0) {
            return false; // 0 = unlimited
        }

        var used = this.getTokensUsedToday(agentSysId);
        if (used < budget) {
            return false;
        }

        gs.eventQueue(AIControlTowerBroker.EVENT.BUDGET_EXCEEDED, agentGr, String(used), String(budget));
        return this._quarantine(agentGr,
            'Budget breaker: ' + used + ' tokens used today against a daily budget of ' + budget);
    },

    /**
     * Tokens consumed by an agent since local midnight (single aggregate query).
     * @param {string} agentSysId
     * @returns {number}
     */
    getTokensUsedToday: function (agentSysId) {
        var ga = new GlideAggregate(AIControlTowerBroker.TABLE_AUDIT);
        ga.addQuery('agent', agentSysId);
        ga.addEncodedQuery('sys_created_onONToday@javascript:gs.beginningOfToday()@javascript:gs.endOfToday()');
        ga.addAggregate('SUM', 'total_tokens');
        ga.setGroup(false);
        ga.query();
        if (ga.next()) {
            var sum = parseInt(ga.getAggregate('SUM', 'total_tokens'), 10);
            return isNaN(sum) ? 0 : sum;
        }
        return 0;
    },

    /**
     * Release a quarantined agent. Compliance officers only.
     * @param {string} agentId x_2086130_aict_agent.agent_id
     * @returns {boolean}
     */
    releaseAgent: function (agentId) {
        if (!gs.hasRole('x_2086130_aict.compliance_officer')) {
            gs.warn('[Sentinel-Wall] ' + gs.getUserName() + ' attempted to release agent ' + agentId + ' without the compliance role');
            return false;
        }
        var agentGr = new GlideRecord(AIControlTowerBroker.TABLE_AGENT);
        agentGr.addQuery('agent_id', agentId);
        agentGr.addQuery('status', 'quarantined');
        agentGr.setLimit(1);
        agentGr.query();
        if (!agentGr.next()) {
            return false;
        }
        agentGr.setValue('status', 'active');
        return !!agentGr.update();
    },

    /* ====================================================================== */
    /* Decision pipeline                                                      */
    /* ====================================================================== */

    _decide: function (ctx) {
        var DECISION = AIControlTowerBroker.DECISION;

        // 1. Agent identity + quarantine gate ---------------------------------
        ctx.agent = this._getAgent(ctx.agentId);
        if (!ctx.agent) {
            return this._outcome(DECISION.BLOCKED, 'unregistered_agent',
                'Agent is not registered with the AI Control Tower');
        }
        if (ctx.agent.status !== 'active') {
            return this._outcome(DECISION.BLOCKED, 'agent_quarantined',
                'Agent is ' + ctx.agent.status + ' - all traffic is rejected until Compliance releases it');
        }

        // 2. Token budget gate ------------------------------------------------
        if (ctx.agent.dailyTokenBudget > 0) {
            var used = this.getTokensUsedToday(ctx.agent.sysId);
            if (used + ctx.totalTokens > ctx.agent.dailyTokenBudget) {
                return this._outcome(DECISION.BLOCKED, 'budget_exceeded',
                    'Daily token budget exhausted (' + used + ' of ' + ctx.agent.dailyTokenBudget + ' used)');
            }
        }

        // 3. Information barrier ----------------------------------------------
        var verdict = this.validator.evaluate({
            userId: ctx.userId,
            agentWallSide: ctx.agent.wallSide,
            text: ctx.text
        });

        var outcome;
        if (!verdict.allowed) {
            // Outbound model output can be salvaged by redaction; inbound prompts and
            // retrieved documents are rejected outright so MNPI never reaches the LLM.
            // A semantic hit has no specific span to cut out, so such a response is blocked whole.
            var decision = (ctx.direction === 'response' && verdict.redactable) ? DECISION.REDACTED : DECISION.BLOCKED;
            outcome = this._outcome(decision, verdict.violationType, verdict.reason);
        } else if (verdict.flagged) {
            outcome = this._outcome(DECISION.FLAGGED, verdict.violationType, verdict.reason);
        } else {
            outcome = this._outcome(DECISION.ALLOWED, 'none', verdict.reason); // reason notes a degraded (lexical-only) check
        }

        outcome.userWallSide = verdict.userWallSide;
        outcome.matchedEntityId = verdict.matchedEntityId;
        outcome.matchedTerms = verdict.matchedTerms;
        outcome.matchMethod = verdict.matchMethod;
        outcome.matchConfidence = verdict.matchConfidence;
        outcome.semanticChecked = verdict.semanticChecked;
        outcome.sanitizedText = verdict.sanitizedText;
        return outcome;
    },

    /* ====================================================================== */
    /* Internals                                                              */
    /* ====================================================================== */

    _normalise: function (request) {
        request = request || {};
        var promptTokens = this._toInt(request.promptTokens);
        var completionTokens = this._toInt(request.completionTokens);
        var direction = String(request.direction || 'prompt');

        return {
            agentId: String(request.agentId || '').trim(),
            userId: String(request.userId || gs.getUserID()),
            direction: AIControlTowerBroker.DIRECTIONS[direction] ? direction : 'prompt',
            text: String(request.text || ''),
            requestId: String(request.requestId || gs.generateGUID()),
            model: String(request.model || ''),
            promptTokens: promptTokens,
            completionTokens: completionTokens,
            totalTokens: promptTokens + completionTokens,
            agent: null
        };
    },

    _outcome: function (decision, violationType, reason) {
        return {
            decision: decision,
            violationType: violationType,
            reason: reason,
            userWallSide: '',
            matchedEntityId: '',
            matchedTerms: [],
            matchMethod: 'none',
            matchConfidence: 0,
            semanticChecked: false,
            sanitizedText: '',
            evaluationMs: 0
        };
    },

    _getAgent: function (agentId) {
        if (!agentId) {
            return null;
        }
        var gr = new GlideRecord(AIControlTowerBroker.TABLE_AGENT);
        gr.addQuery('agent_id', agentId); // unique index
        gr.setLimit(1);
        gr.query();
        if (!gr.next()) {
            return null;
        }
        return {
            sysId: gr.getUniqueValue(),
            name: gr.getValue('name') || '',
            status: gr.getValue('status'),
            wallSide: gr.getValue('wall_side'),
            model: gr.getValue('llm_model') || '',
            dailyTokenBudget: this._toInt(gr.getValue('daily_token_budget'))
        };
    },

    _countRecentViolations: function (agentSysId) {
        var since = new GlideDateTime();
        since.addSeconds(-60 * this.windowMinutes);

        var ga = new GlideAggregate(AIControlTowerBroker.TABLE_AUDIT);
        ga.addQuery('agent', agentSysId);
        ga.addQuery('sys_created_on', '>=', since.getValue());
        ga.addQuery('violation_type', 'IN', AIControlTowerBroker.BARRIER_VIOLATIONS);
        ga.addAggregate('COUNT');
        ga.setGroup(false);
        ga.query();
        if (ga.next()) {
            var count = parseInt(ga.getAggregate('COUNT'), 10);
            return isNaN(count) ? 0 : count;
        }
        return 0;
    },

    _quarantine: function (agentGr, reason) {
        agentGr.setValue('status', 'quarantined');
        agentGr.setValue('quarantine_reason', reason.substring(0, 500));
        // The agent business rules stamp quarantined_at and publish agent.quarantined.
        var ok = !!agentGr.update();
        if (ok) {
            gs.warn('[Sentinel-Wall] Agent ' + agentGr.getValue('agent_id') + ' quarantined. ' + reason);
        }
        return ok;
    },

    _writeAudit: function (ctx, outcome) {
        var isViolation = outcome.decision === AIControlTowerBroker.DECISION.BLOCKED ||
            outcome.decision === AIControlTowerBroker.DECISION.REDACTED;

        var gr = new GlideRecord(AIControlTowerBroker.TABLE_AUDIT);
        gr.initialize();
        gr.setValue('request_id', ctx.requestId);
        gr.setValue('agent_identifier', ctx.agentId.substring(0, 64));
        if (ctx.agent) {
            gr.setValue('agent', ctx.agent.sysId);
        }
        gr.setValue('user', ctx.userId);
        gr.setValue('user_wall_side', outcome.userWallSide);
        gr.setValue('direction', ctx.direction);
        gr.setValue('decision', outcome.decision);
        gr.setValue('violation_type', outcome.violationType);
        gr.setValue('reason', (outcome.reason || '').substring(0, 500));
        if (outcome.matchedEntityId) {
            gr.setValue('matched_entity', outcome.matchedEntityId);
        }
        gr.setValue('matched_terms', outcome.matchedTerms.join(', ').substring(0, 1000));
        if (ctx.agent && AIControlTowerBroker.BARRIER_VIOLATIONS.indexOf(outcome.violationType) > -1 &&
                (outcome.decision === AIControlTowerBroker.DECISION.BLOCKED ||
                 outcome.decision === AIControlTowerBroker.DECISION.REDACTED)) {
            var caseId = this._recordBreachCase(ctx, outcome);
            if (caseId) {
                gr.setValue('breach_case', caseId);
            }
        }
        gr.setValue('match_method', outcome.matchMethod);
        gr.setValue('match_confidence', outcome.matchConfidence);
        gr.setValue('semantic_checked', outcome.semanticChecked);
        gr.setValue('content_hash', ctx.text ? new GlideDigest().getSHA256Hex(ctx.text) : '');
        if (isViolation && outcome.sanitizedText) {
            gr.setValue('redacted_excerpt', outcome.sanitizedText.substring(0, AIControlTowerBroker.EXCERPT_LENGTH));
        }
        gr.setValue('llm_model', ctx.model || (ctx.agent ? ctx.agent.model : ''));

        // A blocked prompt never reached the LLM, so it consumed no tokens.
        var metered = outcome.decision !== AIControlTowerBroker.DECISION.BLOCKED;
        var total = metered ? ctx.totalTokens : 0;
        gr.setValue('prompt_tokens', metered ? ctx.promptTokens : 0);
        gr.setValue('completion_tokens', metered ? ctx.completionTokens : 0);
        gr.setValue('total_tokens', total);
        gr.setValue('estimated_cost', ((total / 1000) * this.costPer1kTokens).toFixed(4));
        gr.setValue('evaluation_ms', outcome.evaluationMs);

        var sysId = gr.insert();
        if (!sysId) {
            // No audit trail = no interaction. Downgrade whatever was decided.
            gs.error('[Sentinel-Wall] Audit write failed for request ' + ctx.requestId + ' - failing closed');
            outcome.decision = AIControlTowerBroker.DECISION.BLOCKED;
            outcome.violationType = 'engine_error';
            outcome.reason = 'Audit trail could not be written - request blocked (fail closed)';
            return { sysId: '', number: '' };
        }
        return { sysId: sysId, number: gr.getValue('number') || '' };
    },

    /**
     * Open or update the Control Room case for a barrier violation. Never throws:
     * a case-management failure must not cost the audit row or change the decision.
     */
    _recordBreachCase: function (ctx, outcome) {
        try {
            return new BreachCaseManager().recordBreach({
                agentSysId: ctx.agent.sysId,
                agentName: ctx.agent.name,
                entityId: outcome.matchedEntityId,
                violationType: outcome.violationType,
                matchMethod: outcome.matchMethod,
                matchConfidence: outcome.matchConfidence,
                direction: ctx.direction
            });
        } catch (e) {
            gs.error('[Sentinel-Wall] Breach case could not be recorded for request ' + ctx.requestId + ': ' + e);
            return '';
        }
    },

        _toInt: function (value) {
        var n = parseInt(value, 10);
        return (isNaN(n) || n < 0) ? 0 : n;
    },

    type: 'AIControlTowerBroker'
};
