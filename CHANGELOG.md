# Changelog

All notable changes to Sentinel-Wall: MNPI AI Control Tower (`x_2086130_aict`).
Versions follow [Semantic Versioning](https://semver.org/). Each `## [x.y.z]` section
becomes the notes of the GitHub Release for tag `vx.y.z`.

## [Unreleased]

### Planned
- Semantic-layer evaluation run: precision and recall by detection method with and
  without the semantic layer, block threshold chosen on a held-out split, and red-team
  results (`evals/`).

## [1.0.0] - 2026-12-03

First release.

### Information barrier
- `AIControlTowerBroker`: evaluates every prompt, retrieved document and model response
  against the user's wall clearance, the agent's side of the wall and the restricted list;
  allows, flags, redacts or blocks; fails closed.
- Layered detection with confidence scores: literal (100), normalised / disguised spellings
  (90), curated descriptors near deal language (80), typos (75), descriptors alone (55),
  optional LLM semantic classifier (up to 95).
- Wall-crossings as their own table: one person can be crossed for several deals; only
  active, unexpired crossings count.
- Immutable audit trail storing a SHA-256 and a redacted excerpt, never the raw prompt.
- Circuit breakers that quarantine an agent after repeated violations or when its daily
  token budget is exhausted; only Compliance can release it.

### Compliance workflow
- Breach cases (extends `task`): violations grouped per agent and deal, assigned to the
  Control Room, triaged by confirm, dismiss as false positive (with reason) or escalate.
- Wall-crossing request flow: the requester types the code name they were given; deal lead
  then Control Room approval, auto-reject after 3 days, time-boxed activation, hourly
  expiry, revoke and cancel. The request form cannot be used to probe the restricted list.
- Restricted-list import: daily HTTPS CSV feed and manual upload; feed entries missing from
  a run are deactivated, held when the run is empty or would remove more than 20%.
- Control Room dashboard: breaches over time, top offending agents, quarantined agents,
  token spend per agent, detection-method mix, triage outcomes by match method.
- Event-driven email notifications that never include matched terms or deal names.

### Real AI traffic
- `ClaudeGateway`: screens the whole outgoing conversation, calls Claude (Anthropic
  Messages API), then screens and redacts or withholds the answer; meters real token usage.
- Sentinel-Wall REST API: `/chat` for the signed-in user and `/screen` (broker as a
  service for AI apps outside ServiceNow).
- Sentinel-Wall Assistant chat page.
- Optional native Anthropic transport for the semantic classifier (structured outputs).

### Platform
- Defined as code with the ServiceNow SDK and Fluent: tables, ACLs, business rules, flow,
  UI policies, forms and lists, navigation, notifications, dashboard, REST API.
- ATF regression suite "Sentinel-Wall Regression": 10 server-side tests, all passing on
  the development instance.

### Fixed during development
- Audit log and wall-crossing records were saved without a number.
- Redeploying the app no longer clears the Anthropic API key entered on the instance.
