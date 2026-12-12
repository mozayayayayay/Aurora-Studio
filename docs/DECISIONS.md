# Aurora Studio — Decision Log

This log records confirmed decisions. Proposed approaches remain proposals until explicitly accepted or technically validated.

## Confirmed decisions

### D-001 — Product name
**Decision:** The project is named Aurora Studio.  
**Status:** Accepted.

### D-002 — Repository as source of truth
**Decision:** The GitHub repository tracks requirements, architecture, implementation status, decisions, and progress so work can resume consistently.  
**Status:** Accepted.

### D-003 — No implementation before explicit authorization
**Decision:** Do not create or modify application implementation until the owner explicitly says **GO** or **build**. Planning and documentation are allowed.  
**Status:** Accepted.

### D-004 — Cloud-only AI
**Decision:** AI agents and model inference must be cloud-hosted. The user's PC may run the UI and a Roblox Studio connector, but not local AI models or local autonomous AI agents.  
**Status:** Accepted.

### D-005 — $0 operating target
**Decision:** No required paid subscriptions, paid API keys, paid hosting, or surprise charges. Use free services where possible; pause if free capacity is exhausted.  
**Status:** Accepted with the technical caveat that unlimited always-on cloud AI/infrastructure cannot be guaranteed for free.

### D-006 — Manual Roblox publishing
**Decision:** Aurora may build, test, debug, improve, save, and sync approved project changes, but must never publish automatically. The owner manually publishes through Roblox Studio.  
**Status:** Accepted; absolute constraint.

### D-007 — Sandbox-first workflow
**Decision:** Agents work in a separate Sandbox. QA and review precede promotion. The owner must approve changes before they merge into Main Project.  
**Status:** Accepted.

### D-008 — Image Studio scope
**Decision:** Image Studio displays game thumbnails only. It generates five thumbnail choices per request. General game assets are handled by a separate background image-generation agent.  
**Status:** Accepted.

### D-009 — 3D modeling agent
**Decision:** Include a specialist agent for Roblox-compatible 3D models and environment assets, coordinated with world building, image generation, review, and QA.  
**Status:** Accepted.

### D-010 — Cross-platform companion
**Decision:** Plan for Linux Mint desktop and Android APK with shared cloud projects and state. Studio-dependent actions require the connected PC.  
**Status:** Accepted.

## Open decisions

The following must be resolved or validated before implementation:
- Cloud backend, database, object storage, and hosting that fit the $0 policy.
- Authentication, account recovery, and secure provider-secret storage.
- Exact provider list and permitted fallback behavior.
- Orchestration engine and task persistence design.
- Roblox Studio bridge approach and compatibility with Vinegar/Wine.
- Rojo or another project synchronization strategy.
- Android packaging technology.
- Playtest video/streaming feasibility and network requirements.
- Free image-generation and 3D-modeling options.
- Obsidian sync and conflict-handling approach.
- Whether optional features such as a visual workflow editor, template library, and marketplace are in initial scope.

## Decision rules

- Record the date, context, alternatives, trade-offs, and owner approval for significant future decisions.
- Do not silently convert a proposal into a confirmed requirement.
- If a decision conflicts with an absolute guardrail (manual publishing, explicit merge approval, or no paid usage), the guardrail wins unless the owner explicitly revises it.
