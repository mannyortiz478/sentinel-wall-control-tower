# Sentinel-Wall: MNPI AI Control Tower (`x_2086130_aict`)

Scoped ServiceNow application, defined entirely as code with the Now SDK (4.14.2) and
Fluent. It intercepts AI agent traffic, enforces the private-side / public-side
information barrier (SEC Rule 10b-5, FINRA information-barrier controls), writes an
immutable audit trail, meters token spend and quarantines misbehaving agents.

## Layout

| Path | Contents |
|---|---|
| `src/fluent/roles.now.ts` | `admin`, `compliance_officer`, `agent_executor` (no role contains another) |
| `src/fluent/tables.now.ts` | AI Agent, Restricted List Entity, Wall Clearance, AI Audit Log, Wall-Crossing, Breach Case (extends task), import staging table |
| `src/fluent/acls.now.ts` | 23 table and field ACLs |
| `src/fluent/notifications.now.ts` | Two recipient groups and four event-driven email notifications (bodies in `src/email/*.html`) |
| `src/fluent/integrations.now.ts` | REST Message for the semantic classifier endpoint |
| `src/fluent/events.now.ts` | `mnpi.breach`, `agent.quarantined`, `agent.released`, `budget.exceeded` |
| `src/fluent/business-rules.now.ts` | Audit immutability, breach breaker (sync), token budget monitor (async), agent status guard/events, restricted list normalisation |
| `src/fluent/navigation.now.ts` | "Sentinel-Wall" application menu and its modules, role-gated to match the table ACLs |
| `src/fluent/forms.now.ts` | Form and list layouts for all four tables, plus UI policies (wall-crossing fields, quarantine details, detection fields) |
| `src/fluent/tests.now.ts` | ATF regression suite "Sentinel-Wall Regression" (9 server-side tests) |
| `src/fluent/wall-crossing.now.ts` | Wall-crossing approval flow, its business rules, hourly expiry job, revoke / cancel buttons |
| `src/fluent/breach-cases.now.ts` | Breach case triage buttons (start review, confirm, dismiss as false positive, escalate) |
| `src/fluent/ai-gateway.now.ts` | Claude gateway: script include, LLM properties, Sentinel-Wall REST API (`/chat`, `/screen`), chat page and menu item |
| `src/ui/assistant.*` | Chat page markup and client script |
| `src/fluent/dashboard.now.ts` | "Sentinel-Wall Control Room" Platform Analytics dashboard |
| `src/fluent/restricted-list-import.now.ts` | Restricted-list feed: data sources, transform map, daily scheduled import |
| `src/fluent/script-includes.now.ts` | Script include bindings, system properties, cross-scope privilege, seed fix script |
| `src/fluent/generated/keys.ts` | Now.ID to sys_id registry. Generated, **must stay committed** |
| `src/server/*.js` | `ClaudeGateway`, `AIControlTowerBroker`, `MNPIWallValidator`, `MNPISemanticClassifier`, `BreachCaseManager`, `WallCrossingService`, `RestrictedListSync`, `SeedDemoData` |
| `samples/restricted-list-sample.csv` | Fictional feed file for trying the import |
| `.github/workflows/servicenow-cicd.yml` | Build, deploy to TEST, optional ATF gate, App Repo publish (company instances only) |
| `.github/workflows/release.yml` | Versioned GitHub Releases from `v*` tags |
| `CHANGELOG.md` | Release notes per version |

## Getting started

```bash
npm ci
npx now-sdk auth --add https://<dev-instance>.service-now.com   # once, local only
npm run build        # compiles Fluent to dist/app
npm run deploy       # installs on the authenticated instance
```

Then, on a non-production instance, run the fix script **Sentinel-Wall - Seed Demo Data**
(System Definition > Fix Scripts) to load fictional deals, agents and clearances and
replay 17 sample interactions through the broker (which opens breach cases) and triage a few of the cases.

## Calling the broker

```javascript
var verdict = new x_2086130_aict.AIControlTowerBroker().evaluate({
    agentId: 'EQ-RESEARCH-ASSIST',
    userId: gs.getUserID(),
    direction: 'prompt',          // prompt | response | tool_call
    text: promptText,
    promptTokens: 812,
    completionTokens: 0
});
if (!verdict.allowed) {
    // decision is 'blocked' or 'redacted'; for 'redacted' forward verdict.sanitizedText
}
```

Call it three times per LLM round trip: on the prompt, on every retrieved RAG chunk
(`tool_call`), and on the model response. Other scopes need an approved cross-scope
access request, because the script include uses caller restriction.

## Policy

| Agent side | User side | Restricted-list hit |
|---|---|---|
| Public | any | Block (redact on responses) |
| Private | Private / Above the wall | Allow |
| Private | Public, with an active, unexpired wall-crossing for that deal (one person can hold several) | Allow |
| Private | Public otherwise, or no clearance on file | Block |

A not-permitted hit blocks only when its match confidence reaches
`x_2086130_aict.match.block_threshold` (default 70). Below that it is allowed and
flagged `possible_mnpi`. Watch-list hits are allowed and flagged. Unregistered or quarantined agents, exhausted
token budgets and engine errors all block (fail closed).

## Matching

| Method | Confidence | Example caught |
|---|---|---|
| `literal` | 100 | `Project Falcon`, `$HLCN` |
| `normalised` | 90 | `Pr0ject F-a-l-c-o-n`, `ProjectFalcon`, `Halcyón Robotics`, `H L C N` |
| `descriptor_context` | 80 | `the robotics target` within 15 words of deal language (`bid`, `tender offer`, ...) |
| `fuzzy` | 75 | `Projct Falcon`, `Halcyon Robtics` (1 edit under 10 characters, 2 from 10) |
| `descriptor` | 55 | `the robotics target` with no deal language nearby |
| `semantic` | model's score, capped at 95 | rewording nobody anticipated, judged by an LLM against each deal's Semantic profile (off by default) |

Descriptors are the comma-separated paraphrases Compliance enters on each restricted
entity. The deal-language list is the property `x_2086130_aict.match.deal_lexicon`;
typo matching can be switched off with `x_2086130_aict.match.fuzzy_enabled`. Tickers
are never fuzzy-matched.

## Semantic layer (optional, off by default)

`MNPISemanticClassifier` asks an LLM whether the text refers to a restricted deal by
paraphrase or implication. It runs only when the lexical layers have not already
blocked, and only for deals the user/agent pair is not cleared for.

**Trust boundary.** Each call sends the screened text and the *Semantic profile* of the
candidate deals to the model. Both can be MNPI. The endpoint must be a bank-tenant or
self-hosted deployment with no provider retention, reached through the firm's LLM
gateway. Code names, issuers, tickers, aliases and notes are never sent.

To enable on an instance:

1. Write a Semantic profile (no names or tickers) on each restricted entity to be covered.
2. On the REST Message **Sentinel-Wall Semantic Classifier**, set the endpoint (or the
   property `x_2086130_aict.semantic.endpoint`), authentication and, if needed, a MID Server.
   The endpoint must accept an OpenAI-compatible chat-completions request.
3. Set `x_2086130_aict.semantic.model` if the endpoint needs a model name.
4. Set `x_2086130_aict.semantic.enabled` to `true`.

| Property | Default | Effect |
|---|---|---|
| `semantic.mode` | `gated` | `gated` calls the model only when the text contains deal language or a low-confidence lexical hit; `always` screens every eligible interaction |
| `semantic.fail_mode` | `closed` | On timeout, HTTP error or malformed model output: `closed` blocks, `open` falls back to lexical screening |
| `semantic.timeout_ms` | `8000` | HTTP timeout |
| `semantic.max_candidates` | `40` | Deal profiles per call, ranked by word overlap with the text when more qualify |
| `semantic.max_chars` | `6000` | Characters of text sent |

A semantic hit has no span to redact, so a matching model response is blocked whole
rather than redacted. The audit log records `semantic_checked` on every row the model saw.

## Compliance workflow

### Breach cases

Every barrier violation (`mnpi_wall_breach`, `restricted_ticker`) lands on a **Breach Case**
(extends `task`, prefix `SWC`) assigned to *Sentinel-Wall Control Room*. Repeat breaches by
the same agent on the same restricted entity are added to the open case (`breach_count`,
strongest match kept) instead of opening new ones. The audit row carries the case
reference from the moment it is written, so the audit log stays write-once.

Triage buttons on the case (compliance officers only):

| Button | Result |
|---|---|
| Start review | Work in Progress, assigned to you |
| Confirm breach | Close notes required. Outcome *confirmed*, Closed Complete |
| Dismiss as false positive | Dismissal reason and close notes required. Outcome *false_positive*, Closed Skipped |
| Escalate | Priority 1, reassigned to *Sentinel-Wall Compliance Escalations*, who are emailed |

Dismissals keep the case's match method and confidence. The dashboard's *Triage and tuning*
tab plots outcome by match method, which is the evidence for raising
`x_2086130_aict.match.block_threshold` or tightening a deal's descriptors.

### Wall-crossings

Crossings are their own table (`SWX` numbers): one row per person per deal, so a person can
be over the wall for several deals at once. The validator honours a crossing only while it is
`active` and before `expires`.

1. **Request** (Sentinel-Wall > Request a Wall-Crossing, open to everyone signed in): the
   requester types the code name they were given, a justification and the days needed
   (capped by `x_2086130_aict.crossing.max_days`, default 30). The restricted list is never
   browsable; the code name is resolved in system context and an unknown name is accepted
   exactly like a real one, so the form cannot be used to probe the list.
2. **Flow "Sentinel-Wall - Wall-crossing approval"**: the deal lead approves first (skipped if
   the name matched nothing or the deal has no lead), then the Control Room group. Each step
   auto-rejects after 3 days.
3. **Activation**: on final approval the crossing becomes active with `valid_from` / `expires`
   stamped. A request that never matched a deal cannot be activated.
4. **End**: an hourly job marks lapsed crossings expired; Compliance can revoke early;
   the requester can cancel while pending. Closed crossings can never be reopened.

The person on the request is emailed when it becomes active, is rejected, revoked or expires.

### Restricted-list import

| Component | Name |
|---|---|
| Staging table | `x_2086130_aict_restricted_import` |
| Data sources | *Sentinel-Wall Restricted List Feed (HTTPS)* (scheduled), *... Upload (CSV)* (manual) |
| Transform map | *Sentinel-Wall Restricted List Import*, coalesce on `deal_code_name` |
| Schedule | *Sentinel-Wall Restricted List - daily sync*, 05:00, **inactive** until configured |

CSV columns: `external_id, deal_code_name, issuer_name, ticker, aliases, descriptors,
list_type, deal_type, effective_from, effective_to` (see `samples/restricted-list-sample.csv`).
Rows from the feed are marked `source = feed`. After each run, feed entries missing from the
file are deactivated, with two safeguards because a shrinking list fails open: an import with
no valid rows removes nothing, and a run that would remove more than
`x_2086130_aict.import.max_removal_pct` (default 20%) of feed entries removes nothing and
emails the Control Room. Manual entries are never touched.

To go live: set the feed URL (and credentials) on the HTTPS data source, then activate the
scheduled import. To try it: attach the sample CSV to the Upload data source and use
*Load All Records*, then *Run Transform*.

### Control Room dashboard

*Sentinel-Wall Control Room* (Platform Analytics) has two tabs:

- **Control Room**: open cases, quarantined agents, violations in the last 7 days, tokens
  today, violations per day, detection-method mix, top offending agents, token spend per agent.
- **Triage and tuning**: cases awaiting triage, escalated, confirmed and false positives;
  outcome by match method; dismissal reasons; wall-crossings by state.

## Real AI traffic: Claude through the barrier

`ClaudeGateway` is the only path from ServiceNow to Claude (Anthropic Messages API,
`POST https://api.anthropic.com/v1/messages`). Each chat turn:

1. The whole outgoing conversation is screened by the broker (direction `prompt`). If it is
   blocked, Claude is never called. Screening the full transcript, not just the newest
   message, stops a caller from planting MNPI in a doctored history.
2. Claude is called with `model` `claude-opus-5-5`, `output_config.effort` `low`, and the
   server-side refusal fallback (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`).
3. The answer is screened (direction `response`) and metered with the real token usage.
   Redacted answers come back with `[REDACTED-MNPI]`; blocked answers are withheld.

No key, HTTP errors, timeouts and refusals all return nothing from the model.

| Surface | Use |
|---|---|
| Sentinel-Wall > AI Assistant (Claude) | Chat page. Pick the public-side research agent or the private-side deal desk agent and watch the wall work. Each turn shows the prompt and answer decisions and their audit numbers. |
| `POST /api/x_2086130_aict/sentinel/chat` | `{ agentId, messages: [{role, content}] }`. One guarded turn as the signed-in user (a caller cannot borrow another user's clearance). Agents allowed: `x_2086130_aict.assistant.agents`. |
| `POST /api/x_2086130_aict/sentinel/screen` | `{ agentId, userId, direction, text, promptTokens, completionTokens }`. The broker as a service for AI apps outside ServiceNow (any LLM): call it before sending a prompt or retrieved chunk and before showing a response. Requires `agent_executor`. |

### Setup

1. Set `x_2086130_aict.llm.api_key` (type password2, stored encrypted) to an Anthropic API key:
   System Properties, filter on the name. Never commit it.
2. Optional: `x_2086130_aict.llm.model`, `.effort`, `.max_tokens`, `.fallbacks`, `.timeout_ms`.
3. Open Sentinel-Wall > AI Assistant (Claude).

Data leaving the instance: allowed prompts and the agent's description go to Anthropic. Blocked
prompts never leave. Treat the endpoint like any LLM vendor under your firm's data policy.

### AI Agent Studio

This PDI has no AI Agent Studio (`sn_aia_*` tables absent), so no native agent is shipped.
Where it is installed, wrap any agent the same way: give it a script tool that calls
`new x_2086130_aict.AIControlTowerBroker().evaluate({...})` on the user's request and on each
retrieved record, and stop or redact on `allowed: false`, or point the tool at the `/screen`
endpoint. The broker, audit trail, cases and breakers then apply unchanged.

## Notifications

| Event | Recipients |
|---|---|
| `mnpi.breach` | Sentinel-Wall Control Room |
| `agent.quarantined` | Control Room, AI Operations, agent owner |
| `agent.released` | Control Room, AI Operations, agent owner |
| `budget.exceeded` | AI Operations, agent owner |
| `case.escalated` | Compliance Escalations |
| `list.sync_anomaly` | Control Room |
| Wall-crossing active / rejected / revoked / expired | The person on the request |

The three groups (Control Room, AI Operations, Compliance Escalations) ship empty: add members after install. Emails carry the audit number,
agent and detection metadata plus a link, never matched terms or excerpts.

## Navigation

After install, the navigator has a **Sentinel-Wall** menu (admin and compliance roles):
AI Audit Log, Blocked and Redacted, Flagged for Review, All Agents, Quarantined Agents,
Restricted and Watch List (compliance only) and Wall Clearances.

## Automated tests

The ATF suite **Sentinel-Wall Regression** runs ten server-side tests. Each test creates
its own user with the relevant role, inserts its own fictional fixtures and is rolled back
by ATF, so it does not depend on the demo seed data:

| Test | Covers |
|---|---|
| Information barrier policy | Agent side x user clearance, active and expired wall-crossings, watch list |
| Detection layers and confidence | literal 100, normalised 90, descriptor in context 80, fuzzy 75, descriptor only 55, ticker redaction, no fuzzy tickers |
| Fail-closed gates and circuit breakers | Unregistered agent, barrier breaker at threshold, quarantined agent rejected, budget gate, budget breaker |
| Audit trail integrity | SHA-256 stored, raw prompt not stored, redacted excerpt, update and delete aborted |
| Only Compliance can release | App admin cannot release; compliance officer can and is recorded |
| Wall-crossings | Several deals per person; pending, revoked, expired ignored; request resolution with no oracle; time-boxed activation; closed crossings stay closed |
| Breach cases | Case per agent and deal, repeats grouped, flags open none, no deal names in case text, Control Room assignment |
| Breach case triage | Compliance only; reason and notes enforced; escalation; closed cases final |
| Restricted-list feed sync | Row validation; missing feed entries deactivated; manual entries untouched; empty or oversized removals held |
| Claude gateway guard | Model call stubbed (no tokens spent): blocked prompts never sent, request shape, usage metering, answer redaction, refusal, HTTP error, doctored history, malformed conversation |

The approval flow itself (waiting on real approvers) is not covered by ATF; test it by
submitting a request and approving it as the deal lead and a Control Room member.

Run it from **Automated Test Framework > Test Suites**, or from the command line:

```bash
npx now-sdk cicd testsuite run --auth pdi --test-suite-name "Sentinel-Wall Regression"
```

New PDIs have suite execution switched off: set the system property
`sn_atf.schedule.enabled` to `true` first (and `sn_atf.runner.enabled` to `true` if it exists and is false).

## Releases

Versions follow semantic versioning and are published as **GitHub Releases** by
`.github/workflows/release.yml` whenever a `vMAJOR.MINOR.PATCH` tag is pushed. Each release
carries the `CHANGELOG.md` section for that version as its notes, the packed application
(`sentinel-wall-control-tower-vX.Y.Z.zip`) and its SHA-256 checksum. The workflow refuses a
tag that does not match `version` in `package.json`, or a version with no changelog section.

Cut a release:

```bash
# 1. bump "version" in package.json, add "## [x.y.z] - YYYY-MM-DD" to CHANGELOG.md
git commit -am "Release x.y.z"
git tag -a vx.y.z -m "vx.y.z"
git push origin main vx.y.z
```

Install a specific release on an instance:

```bash
git checkout vx.y.z
npm ci
npx now-sdk auth --add https://<instance>.service-now.com --type basic --alias target
npx now-sdk install --auth target
```

The ServiceNow Application Repository is not used: a personal developer instance cannot
publish to it (`SNC apps must be registered before upload to AppRepo`). The
`publish-app-repo` job in the CI workflow works only from a company instance entitled to
the repository.

## CI/CD secrets

`SN_TEST_INSTANCE_URL`, `SN_TEST_OAUTH_CLIENT_ID`, `SN_TEST_OAUTH_CLIENT_SECRET`
(OAuth client-credentials application on the TEST instance), optional variable
`SN_ATF_SUITE_NAME` (set it to `Sentinel-Wall Regression` to gate the deploy on the ATF suite), and a GitHub environment named `servicenow-test`.
