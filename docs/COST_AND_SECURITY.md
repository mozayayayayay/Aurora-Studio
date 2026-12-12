# Aurora Studio — Cost and Security Guardrails

## 1. Cost policy

Aurora targets $0 to build, install, and operate.

Prohibited without explicit future authorization:
- Required subscriptions
- Paid AI API usage
- Paid hosting/database/storage requirements
- Paid agent tools
- Automatic upgrades to paid tiers
- Silent paid-provider fallback
- Any background action that can incur a charge

A free-tier API is not necessarily unlimited, permanent, or available to every account. Chat product subscriptions do not automatically include API credits.

## 2. Quota-aware operation

- Track provider availability and quota signals when exposed.
- Make uncertainty clear when exact quota data is unavailable.
- Prefer compatible free providers that the user has configured and permitted.
- Save task checkpoints before switching providers.
- Do not switch to a paid service to keep a task running.
- If no allowed free capacity remains, pause the task and explain what is blocked.
- Apply equivalent guardrails to image generation, 3D generation, storage, hosting, and notifications.

## 3. Availability expectations

Free cloud services may sleep, impose rate limits, restrict bandwidth/storage, change their terms, or discontinue free access. A cloud-only AI architecture can still have outages and quota interruptions. Always-on unlimited AI at $0 cannot be promised.

If the user's PC is offline, Studio-dependent actions and local playtest access are unavailable. Cloud-only planning may continue only if the cloud backend and provider capacity remain available.

## 4. Secrets and credentials

- Store provider keys only in a secure backend secret store or encrypted credential vault.
- Never commit secrets to Git.
- Never place secrets in frontend bundles, Roblox scripts, logs, generated assets, or screenshots.
- Redact credentials and sensitive headers from diagnostics.
- Provide a way to disconnect/revoke provider credentials.
- Use least-privilege scopes and short-lived connector pairing credentials where possible.

## 5. Connector security

- Pair the local connector to the user's account and project explicitly.
- Restrict file access to approved project roots.
- Validate paths and reject traversal or unexpected symlinks.
- Require approval for changes to the protected main project.
- Keep an audit trail of agent actions, file changes, approvals, and sync operations.
- Expose only necessary Studio actions.
- Do not expose a publish-game capability to agents or the connector.

## 6. Data handling

- Keep project data scoped to its owner and authorized collaborators.
- Clearly explain what is sent to each AI provider.
- Minimize provider context to what a task needs.
- Do not send secrets or unrelated personal data to providers.
- Support export and deletion planning.
- Treat research results, game files, scripts, generated content, and agent messages as untrusted input.

## 7. Roblox publishing protection

Publishing is outside Aurora's automated workflow. Aurora can prepare and sync approved local project files, but the user must manually publish from Roblox Studio. This must be enforced by design, not merely by a prompt telling an agent not to publish.

## 8. Operational transparency

The user should be able to inspect:
- Connected providers and models
- Provider errors and quota status when available
- Current and historical usage where exposed
- Which provider handled a task
- What files changed
- What tests ran and their results
- Which actions require approval
- Why work paused or failed
