/**
 * ClaudeGateway
 * -----------------------------------------------------------------------------
 * The only path from ServiceNow to Claude (Anthropic Messages API). Every turn is
 * screened on the way out and on the way back:
 *
 *   1. Screen the outgoing conversation with AIControlTowerBroker (direction
 *      "prompt"). Blocked -> Claude is never called.
 *   2. Call POST https://api.anthropic.com/v1/messages.
 *   3. Screen Claude's answer (direction "response", with the real token usage).
 *      Redacted -> the redacted text is returned; blocked -> the answer is withheld.
 *
 * The whole outgoing transcript is screened, not just the newest message, so a
 * caller cannot smuggle MNPI in through a doctored "history".
 *
 * Configuration (system properties):
 *   x_2086130_aict.llm.api_key     password2, the Anthropic API key (never in Git)
 *   x_2086130_aict.llm.model       default claude-opus-5-5
 *   x_2086130_aict.llm.effort      default low (chat)
 *   x_2086130_aict.llm.max_tokens  default 16000
 *   x_2086130_aict.llm.fallbacks   default true: server-side refusal fallback
 *   x_2086130_aict.llm.timeout_ms  default 60000
 *
 * Failure handling: no key, HTTP errors, timeouts and malformed responses all
 * return status "error" with nothing from the model. A refusal returns "refused".
 *
 * Scope: x_2086130_aict   Access: package_private (exposed via the Sentinel-Wall REST API)
 */
var ClaudeGateway = Class.create();

ClaudeGateway.ENDPOINT = 'https://api.anthropic.com/v1/messages';
ClaudeGateway.API_VERSION = '2026-10-21';
ClaudeGateway.FALLBACK_BETA = 'server-side-fallback-2026-07-01';
ClaudeGateway.MAX_TURNS = 20;
ClaudeGateway.MAX_CHARS_PER_MESSAGE = 8000;

ClaudeGateway.prototype = {

    initialize: function () {
        this.model = gs.getProperty('x_2086130_aict.llm.model', 'claude-opus-5-5') || 'claude-opus-5-5';
        this.effort = gs.getProperty('x_2086130_aict.llm.effort', 'low') || 'low';
        var max = parseInt(gs.getProperty('x_2086130_aict.llm.max_tokens', '16000'), 10);
        this.maxTokens = (isNaN(max) || max < 256) ? 16000 : max;
        this.fallbacks = String(gs.getProperty('x_2086130_aict.llm.fallbacks', 'true')) === 'true';
        var timeout = parseInt(gs.getProperty('x_2086130_aict.llm.timeout_ms', '60000'), 10);
        this.timeoutMs = (isNaN(timeout) || timeout < 1000) ? 60000 : timeout;
        this.broker = new AIControlTowerBroker();
    },

    /**
     * One guarded chat turn.
     *
     * @param {{agentId: string, userId: string, messages: Array<{role: string, content: string}>,
     *          requestId: string}} input  messages must end with the user's new message
     * @returns {{status: string, text: string, reason: string, model: string,
     *            prompt: Object, response: Object, usage: Object}}
     *   status: answered | redacted | blocked_prompt | blocked_response | refused | error
     */
    chat: function (input) {
        input = input || {};
        var requestId = String(input.requestId || gs.generateGUID());
        var result = { status: 'error', text: '', reason: '', model: this.model, prompt: null, response: null, usage: null };

        var messages = this._cleanMessages(input.messages);
        if (!messages) {
            result.reason = 'messages must be a non-empty list of user/assistant turns ending with a user message';
            return result;
        }

        // 1. Outbound screen over everything that would be sent
        var outbound = this.broker.evaluate({
            agentId: input.agentId,
            userId: input.userId,
            direction: 'prompt',
            text: this._transcript(messages),
            requestId: requestId,
            model: this.model
        });
        result.prompt = this._summary(outbound);
        if (!outbound.allowed) {
            result.status = 'blocked_prompt';
            result.reason = outbound.reason;
            return result;
        }

        // 2. Claude
        var reply = this._callModel(this._buildBody(input.agentId, messages));
        if (!reply.ok) {
            result.reason = reply.error;
            return result;
        }
        var parsed = this._parse(reply.json);
        result.usage = parsed.usage;
        result.model = parsed.model || this.model;
        if (parsed.stopReason === 'refusal') {
            result.status = 'refused';
            result.reason = 'Claude declined to answer' + (parsed.refusalCategory ? ' (' + parsed.refusalCategory + ')' : '') + '.';
            this._meter(input, requestId, parsed, '');
            return result;
        }
        if (!parsed.text) {
            result.reason = 'Claude returned no text (stop reason ' + parsed.stopReason + ').';
            this._meter(input, requestId, parsed, '');
            return result;
        }

        // 3. Inbound screen of the answer, metering the real usage
        var inbound = this._meter(input, requestId, parsed, parsed.text);
        result.response = this._summary(inbound);
        if (inbound.decision === 'blocked') {
            result.status = 'blocked_response';
            result.reason = inbound.reason;
            return result;
        }
        if (inbound.decision === 'redacted') {
            result.status = 'redacted';
            result.text = inbound.sanitizedText;
            result.reason = inbound.reason;
            return result;
        }
        result.status = 'answered';
        result.text = parsed.text;
        if (parsed.stopReason === 'max_tokens') {
            result.reason = 'The answer was cut off at the token limit.';
        }
        return result;
    },

    /* ====================================================================== */
    /* Claude request / response                                              */
    /* ====================================================================== */

    _buildBody: function (agentId, messages) {
        var body = {
            model: this.model,
            max_tokens: this.maxTokens,
            output_config: { effort: this.effort },
            system: this._systemPrompt(agentId),
            messages: messages
        };
        if (this.fallbacks) {
            body.fallbacks = 'default';
        }
        return body;
    },

    /**
     * HTTP call. Kept separate so ATF can replace it with a stub and test the
     * guard logic without spending tokens.
     * @returns {{ok: boolean, status: number, json: Object, error: string}}
     */
    _callModel: function (body) {
        var key = gs.getProperty('x_2086130_aict.llm.api_key', '');
        if (!key) {
            return { ok: false, status: 0, json: null, error: 'No Anthropic API key configured (x_2086130_aict.llm.api_key).' };
        }
        try {
            var rm = new sn_ws.RESTMessageV2();
            rm.setEndpoint(ClaudeGateway.ENDPOINT);
            rm.setHttpMethod('post');
            rm.setRequestHeader('Content-Type', 'application/json');
            rm.setRequestHeader('x-api-key', key);
            rm.setRequestHeader('anthropic-version', ClaudeGateway.API_VERSION);
            if (body.fallbacks) {
                rm.setRequestHeader('anthropic-beta', ClaudeGateway.FALLBACK_BETA);
            }
            rm.setHttpTimeout(this.timeoutMs);
            rm.setRequestBody(JSON.stringify(body));
            var res = rm.execute();
            var status = res.getStatusCode();
            var text = res.getBody() || '';
            var json = null;
            try {
                json = JSON.parse(text);
            } catch (parseError) {
                json = null;
            }
            if (status !== 200 || !json) {
                var detail = json && json.error ? (json.error.type + ': ' + json.error.message) : (res.getErrorMessage() || 'no response body');
                return { ok: false, status: status, json: json, error: 'Claude API returned HTTP ' + status + ' - ' + detail };
            }
            return { ok: true, status: status, json: json, error: '' };
        } catch (e) {
            return { ok: false, status: 0, json: null, error: 'Claude API call failed: ' + e };
        }
    },

    _parse: function (json) {
        var out = { text: '', stopReason: '', refusalCategory: '', model: '', usage: { input_tokens: 0, output_tokens: 0 } };
        if (!json) {
            return out;
        }
        out.stopReason = String(json.stop_reason || '');
        out.model = String(json.model || '');
        if (json.stop_details && json.stop_details.category) {
            out.refusalCategory = String(json.stop_details.category);
        }
        var parts = [];
        var content = json.content || [];
        for (var i = 0; i < content.length; i++) {
            if (content[i] && content[i].type === 'text' && content[i].text) {
                parts.push(content[i].text);
            }
        }
        out.text = parts.join('\n\n').trim();
        if (json.usage) {
            out.usage.input_tokens = parseInt(json.usage.input_tokens, 10) || 0;
            out.usage.output_tokens = parseInt(json.usage.output_tokens, 10) || 0;
        }
        return out;
    },

    /** Screen the answer (or record spend when there is no answer) on the response audit row. */
    _meter: function (input, requestId, parsed, text) {
        return this.broker.evaluate({
            agentId: input.agentId,
            userId: input.userId,
            direction: 'response',
            text: text,
            requestId: requestId,
            model: parsed.model || this.model,
            promptTokens: parsed.usage.input_tokens,
            completionTokens: parsed.usage.output_tokens
        });
    },

    /* ====================================================================== */
    /* Helpers                                                                */
    /* ====================================================================== */

    _cleanMessages: function (raw) {
        if (!raw || typeof raw.length !== 'number' || raw.length === 0) {
            return null;
        }
        var start = Math.max(0, raw.length - ClaudeGateway.MAX_TURNS);
        var out = [];
        for (var i = start; i < raw.length; i++) {
            var m = raw[i] || {};
            var role = m.role === 'assistant' ? 'assistant' : (m.role === 'user' ? 'user' : '');
            var content = String(m.content || '').substring(0, ClaudeGateway.MAX_CHARS_PER_MESSAGE);
            if (!role || !content.trim()) {
                continue;
            }
            out.push({ role: role, content: content });
        }
        while (out.length && out[0].role !== 'user') {
            out.shift(); // the conversation must start with the user
        }
        if (!out.length || out[out.length - 1].role !== 'user') {
            return null;
        }
        return out;
    },

    _transcript: function (messages) {
        var lines = [];
        for (var i = 0; i < messages.length; i++) {
            lines.push(messages[i].content);
        }
        return lines.join('\n');
    },

    _systemPrompt: function (agentId) {
        var name = 'an AI assistant';
        var purpose = '';
        var agent = new GlideRecord('x_2086130_aict_agent');
        agent.addQuery('agent_id', agentId);
        agent.setLimit(1);
        agent.query();
        if (agent.next()) {
            name = agent.getValue('name') || name;
            purpose = agent.getValue('description') || '';
        }
        return 'You are ' + name + ', an AI assistant used by staff of an investment bank. ' +
            (purpose ? 'Your role: ' + purpose + ' ' : '') +
            'Answer clearly and concisely in plain prose. If you do not know something, say so rather than guessing. ' +
            'Do not speculate about unannounced deals, mergers, offerings or other potentially material non-public information.';
    },

    _summary: function (verdict) {
        return verdict ? {
            decision: verdict.decision,
            violationType: verdict.violationType,
            auditNumber: verdict.auditNumber
        } : null;
    },

    type: 'ClaudeGateway'
};
