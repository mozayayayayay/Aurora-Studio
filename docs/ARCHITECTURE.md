# Aurora Studio — Proposed Architecture

**Status: conceptual proposal; not implemented or technically validated.**

## 1. System overview

The design separates user interfaces, cloud orchestration, AI provider integrations, persistent project services, and the local Roblox Studio bridge.

```text
Linux Mint Desktop App        Android App
          \                    /
           \                  /
            Shared Cloud API
                   |
          Identity / Projects
                   |
       Orchestration + Task Engine
          /       |        \
    Agent Runtime Event Bus  Policy Gate
       |          |            |
   Provider     Activity    Approvals /
   Adapters     Stream      Cost Rules
       |
  Cloud AI Providers

Shared Services:
- Project and task database
- Artifact / asset storage
- Knowledge and memory service
- Research and analytics adapters
- Obsidian vault synchronization

Connected PC:
- Aurora Desktop Connector
- Roblox Studio bridge / MCP
- Project file sync (Rojo or validated alternative)
- Playtest/log capture
```

## 2. Client applications

### Desktop
A Tauri-based desktop shell with a shared responsive frontend is a candidate because it can target Linux Mint while keeping the UI web-based. This is a proposal, not a locked implementation choice.

### Android
A shared frontend packaged through a suitable Android wrapper (Capacitor or another validated approach) is a candidate. The APK should connect to the same backend and project state as desktop.

### Local connector boundary
The desktop may run a small connector for Studio access, file synchronization, and playtest streaming. It must not run local AI models or autonomous local AI agents. The connector should expose a narrow, authenticated set of capabilities rather than unrestricted machine access.

## 3. Cloud backend

Candidate services:
- Authenticated API for clients and connectors.
- Persistent database for projects, tasks, approvals, provider configuration metadata, and event history.
- Object storage for generated assets, exports, and artifacts.
- WebSocket or equivalent event channel for live activity and state updates.
- Background job queue for long-running agent tasks.
- Provider adapter layer with capability discovery, quota/error handling, and checkpoint handoff.

Specific vendors must be selected only after evaluating genuine free-tier limits, data location, reliability, security, and operational complexity. Do not assume a free tier is permanent or suitable for production.

## 4. Agent orchestration

Agents are role-configured workers coordinated by a Project Director. The orchestrator owns task lifecycle and dependencies. Agents communicate through persisted messages/events and shared artifacts, not private invisible conversations alone.

Core records (conceptual):
- Project
- Environment (Sandbox or Main)
- AgentProfile
- Task
- TaskDependency
- AgentMessage
- Artifact
- ChangeSet
- Approval
- TestRun
- ProviderConnection
- UsageRecord
- KnowledgeNote
- ActivityEvent

Every long-running task should have checkpoints sufficient to resume after a provider failure or service restart.

## 5. Provider adapter contract

Each provider adapter should report:
- Authentication and connection status
- Model identifiers and supported capabilities
- Context limits where known
- Tool/function calling support
- Streaming support
- Rate limits and quota signals where exposed
- Error classification and retry guidance
- Usage/cost information where available

Fallback is allowed only to a compatible provider that is explicitly permitted by the user's cost policy. Before handoff, save task state, relevant context, artifacts, and pending tool operations. Never represent an unverified quota estimate as exact.

## 6. Studio bridge

The connected PC is responsible for local Studio connectivity. The bridge should:
- Authenticate to the cloud backend.
- Pair with the user's account/project.
- Report Studio and bridge health.
- Apply only approved sync operations.
- Keep Sandbox and Main Project paths distinct.
- Capture supported playtest state, logs, and errors.
- Avoid publishing actions entirely.

The user's earlier StudioMCP + Vinegar/Wine setup should be diagnosed before selecting a different connector. Compatibility is an open technical risk.

## 7. Sandbox promotion

Suggested flow:

1. Create a sandbox workspace from a known main-project revision.
2. Assign agent tasks against sandbox branches/worktrees or equivalent isolated copies.
3. Record each agent's changes as a changeset.
4. Run checks and tests.
5. Reviewer consolidates and resolves conflicts.
6. Display diffs, risks, test results, and affected files.
7. Obtain explicit user approval.
8. Merge approved changes into Main Project.
9. Sync approved files to Roblox Studio.
10. Keep rollback points.

A merge approval is not a Roblox publishing approval. Publishing remains manual in Studio and outside Aurora automation.

## 8. Asset pipeline

### Image assets
Image agent generates files and metadata. A validation stage checks dimensions, formats, transparency, file size, and intended use. Assets are stored with prompt, provider, version, and licensing/source metadata where available.

### 3D assets
3D agent creates or assembles models through validated cloud-capable tools or services. A conversion/validation stage checks export format, geometry, scale, collisions, texture links, and performance constraints. A documented import path brings approved assets into the Studio project.

## 9. Knowledge service and Obsidian

Aurora should keep structured internal project memory and optionally synchronize Markdown notes to an Obsidian-compatible vault. Obsidian is a user-facing knowledge interface, not the only database or runtime memory store. Sync must handle edits, conflicts, and offline changes without silently overwriting user notes.

## 10. Analytics and research adapters

Use documented and authorized Roblox data sources. Separate public market research from private game analytics. Private analytics require appropriate account authorization and possibly in-game telemetry. Every metric should include provenance and freshness; unavailable metrics should be shown as unavailable, not fabricated.

## 11. Security boundaries

- Encrypt credentials at rest and in transit.
- Never place provider secrets in source code, logs, client bundles, or generated project files.
- Use least-privilege connector permissions and short-lived pairing credentials.
- Require explicit user confirmation for sensitive operations.
- Keep an audit trail for agent actions and approvals.
- Treat game scripts, web research, generated assets, and agent messages as untrusted input.
- Validate paths and file operations; prevent traversal outside approved project roots.
- Make publishing impossible through the connector's exposed action set.

## 12. Open technical decisions

- Backend host/database/storage that can operate within the $0 policy.
- Authentication and secure secret storage approach.
- Orchestration framework versus custom task engine.
- Exact provider integrations and model capability matrix.
- StudioMCP compatibility with Vinegar/Wine and supported alternatives.
- Rojo workflow and project synchronization strategy.
- Android packaging technology.
- Playtest streaming and remote observation feasibility.
- Free image and 3D generation options and their quotas.
- Obsidian synchronization mechanism.
