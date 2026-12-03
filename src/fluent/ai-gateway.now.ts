import { Property, Record, RestApi, ScriptInclude, UiPage } from '@servicenow/sdk/core'
import { adminRole, complianceOfficerRole } from './roles.now'
import { sentinelWallMenu } from './navigation.now'

/**
 * Real AI traffic through the control tower.
 *
 *   ClaudeGateway        prompt -> broker -> Claude (Anthropic Messages API) -> broker -> user
 *   REST API             POST /api/x_2086130_aict/sentinel/chat    guarded chat turn for the signed-in user
 *                        POST /api/x_2086130_aict/sentinel/screen  broker as a service for AI apps outside
 *                                                                   ServiceNow (agent_executor role)
 *   UI page              x_2086130_aict_assistant.do               chat demo (Sentinel-Wall > AI Assistant)
 *
 * The Anthropic API key is a password2 property set on the instance after install.
 */

export const claudeGateway = ScriptInclude({
    $id: Now.ID['si_claude_gateway'],
    name: 'ClaudeGateway',
    apiName: 'x_2086130_aict.ClaudeGateway',
    description:
        'Guarded path to Claude: screens the outgoing conversation with the broker, calls the Anthropic Messages API, then screens and redacts or withholds the answer.',
    active: true,
    accessibleFrom: 'package_private',
    clientCallable: false,
    script: Now.include('../server/ClaudeGateway.js'),
})

/* ------------------------------- properties -------------------------------- */

Property({
    $id: Now.ID['prop_llm_api_key'],
    name: 'x_2086130_aict.llm.api_key',
    type: 'password2',
    value: '',
    description: 'Anthropic API key used by ClaudeGateway and the anthropic semantic transport. Stored encrypted; set it on the instance, never in source control.',
    // Created on first install only: later deploys must never overwrite the key entered on the instance.
    $meta: { installMethod: 'first install' },
    roles: { read: [adminRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_llm_model'],
    name: 'x_2086130_aict.llm.model',
    type: 'string',
    value: 'claude-opus-5-5',
    description: 'Claude model ID for the assistant.',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_llm_effort'],
    name: 'x_2086130_aict.llm.effort',
    type: 'string',
    value: 'low',
    description: 'output_config.effort sent to Claude: low | medium | high | xhigh | max. Low suits chat.',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_llm_max_tokens'],
    name: 'x_2086130_aict.llm.max_tokens',
    type: 'integer',
    value: 16000,
    description: 'max_tokens for each Claude call.',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_llm_fallbacks'],
    name: 'x_2086130_aict.llm.fallbacks',
    type: 'boolean',
    value: true,
    description:
        'Send fallbacks: "default" (beta server-side-fallback-2026-07-01) so a safety refusal is retried on a fallback model inside the same call.',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_llm_timeout_ms'],
    name: 'x_2086130_aict.llm.timeout_ms',
    type: 'integer',
    value: 60000,
    description: 'HTTP timeout for each Claude call (ms).',
    roles: { read: [adminRole, complianceOfficerRole], write: [adminRole] },
})

Property({
    $id: Now.ID['prop_assistant_agents'],
    name: 'x_2086130_aict.assistant.agents',
    type: 'string',
    value: 'EQ-RESEARCH-ASSIST,IB-DEALDESK-COPILOT',
    description: 'Comma-separated agent IDs the chat endpoint may act as.',
    roles: { read: [adminRole, complianceOfficerRole], write: [complianceOfficerRole] },
})

/* -------------------------------- REST API --------------------------------- */

export const sentinelRestApi = RestApi({
    $id: Now.ID['rest_api_sentinel'],
    name: 'Sentinel-Wall',
    serviceId: 'sentinel',
    shortDescription: 'Guarded Claude chat and the information-barrier broker as a service',
    consumes: 'application/json',
    produces: 'application/json',
    active: true,
    routes: [
        {
            $id: Now.ID['rest_route_chat'],
            name: 'chat',
            method: 'POST',
            path: '/chat',
            shortDescription: 'One guarded chat turn with Claude as the signed-in user. Body: { agentId, messages: [{role, content}] }',
            authentication: true,
            authorization: false,
            active: true,
            script: `(function process(request, response) {
    var body = request.body.data || {};
    var agentId = String(body.agentId || '');
    var allowed = String(gs.getProperty('x_2086130_aict.assistant.agents', '')).split(',');
    var ok = false;
    for (var i = 0; i < allowed.length; i++) {
        if (allowed[i].trim() === agentId) { ok = true; }
    }
    if (!agentId || !ok) {
        response.setStatus(400);
        response.setBody({ status: 'error', reason: 'This agent is not available in the assistant.' });
        return;
    }
    // Always the signed-in user: a caller cannot borrow someone else's wall clearance.
    var result = new x_2086130_aict.ClaudeGateway().chat({
        agentId: agentId,
        userId: gs.getUserID(),
        messages: body.messages,
        requestId: body.requestId ? String(body.requestId) : ''
    });
    response.setStatus(200);
    response.setBody(result);
})(request, response);`,
        },
        {
            $id: Now.ID['rest_route_screen'],
            name: 'screen',
            method: 'POST',
            path: '/screen',
            shortDescription:
                'Screen one prompt, retrieved document or model response for an external AI app. Body: { agentId, userId, direction, text, promptTokens, completionTokens }. Requires agent_executor.',
            authentication: true,
            authorization: false,
            active: true,
            script: `(function process(request, response) {
    if (!gs.hasRole('x_2086130_aict.agent_executor')) {
        response.setStatus(403);
        response.setBody({ error: 'The agent_executor role is required.' });
        return;
    }
    var body = request.body.data || {};
    var verdict = new x_2086130_aict.AIControlTowerBroker().evaluate({
        agentId: String(body.agentId || ''),
        userId: String(body.userId || gs.getUserID()),
        direction: String(body.direction || 'prompt'),
        text: String(body.text || ''),
        requestId: body.requestId ? String(body.requestId) : '',
        model: body.model ? String(body.model) : '',
        promptTokens: body.promptTokens,
        completionTokens: body.completionTokens
    });
    response.setStatus(200);
    response.setBody(verdict);
})(request, response);`,
        },
    ],
})

/* --------------------------------- chat UI --------------------------------- */

export const assistantPage = UiPage({
    $id: Now.ID['ui_page_assistant'],
    endpoint: 'x_2086130_aict_assistant.do',
    category: 'general',
    description: 'Sentinel-Wall Assistant: chat with Claude through the information barrier.',
    html: Now.include('../ui/assistant.html'),
    clientScript: Now.include('../ui/assistant.client.js'),
})

Record({
    $id: Now.ID['module_ai_assistant'],
    table: 'sys_app_module',
    data: {
        title: 'AI Assistant (Claude)',
        application: sentinelWallMenu,
        link_type: 'DIRECT',
        query: 'x_2086130_aict_assistant.do',
        hint: 'Chat with Claude through the information barrier',
        active: true,
        order: 10,
    },
})
