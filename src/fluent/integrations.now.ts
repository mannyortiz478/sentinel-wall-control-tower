import { RestMessage } from '@servicenow/sdk/core'

/**
 * Outbound integration used by MNPISemanticClassifier.
 *
 * OpenAI-compatible chat-completions call. The request body is built in the
 * script include (setRequestBody), so no body template is declared here.
 *
 * Per instance, after install (none of this belongs in Git):
 *   1. Point it at the firm's private-side LLM gateway - either edit the
 *      endpoint on this record or set x_2086130_aict.semantic.endpoint.
 *   2. Configure authentication on the REST Message record (OAuth 2.0 profile,
 *      basic auth profile, or the header your gateway expects).
 *   3. If the gateway is only reachable on-premises, select a MID Server on the
 *      "classify" HTTP method.
 *   4. Set x_2086130_aict.semantic.enabled = true.
 *
 * The placeholder host below does not resolve, so an unconfigured instance
 * fails (and, with fail_mode = closed, blocks) rather than sending data anywhere.
 */
export const semanticClassifierRest = RestMessage({
    $id: Now.ID['rest_semantic_classifier'],
    name: 'Sentinel-Wall Semantic Classifier',
    description:
        'Chat-completions endpoint of the LLM used to judge whether text refers to a restricted deal. Must be inside the private-side trust boundary.',
    endpoint: 'https://llm-gateway.private-side.invalid/v1/chat/completions',
    authenticationType: 'noAuthentication',
    access: 'packagePrivate',
    headers: [
        { $id: Now.ID['rest_semantic_hdr_content_type'], name: 'Content-Type', value: 'application/json' },
        { $id: Now.ID['rest_semantic_hdr_accept'], name: 'Accept', value: 'application/json' },
    ],
    functions: [
        {
            name: 'classify',
            httpMethod: 'POST',
        },
    ],
})
