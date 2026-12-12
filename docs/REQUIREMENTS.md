# Aurora Studio — Requirements

This document separates confirmed requirements from proposed implementation details. A requirement is not considered technically validated merely because it appears here.

## 1. Product and platforms

### Confirmed
- [ ] Standalone desktop application, targeting Linux Mint.
- [ ] Android APK companion.
- [ ] Shared cloud backend, projects, conversations, memory, and settings across desktop and Android.
- [ ] Cloud-hosted AI agents only. No local AI models or local AI inference agents.
- [ ] PC-side software may connect Aurora to Roblox Studio; this is a bridge, not a local AI agent.
- [ ] Clean, premium, animated interface closely guided by the supplied visual reference.

### Design constraints
- Keep the experience simple and uncluttered.
- Use responsive layouts and consistent navigation.
- Make agent activity, progress, errors, and approvals easy to understand.
- Do not claim mobile can directly control Studio when the connected PC is offline.

## 2. Autonomous multi-agent development

- [ ] User can initiate a game project with one or two high-level prompts.
- [ ] A director/orchestrator creates a plan and decomposes work.
- [ ] Specialized agents communicate and share project context.
- [ ] Agents can delegate, request reviews, report blockers, and hand off tasks.
- [ ] Tasks, dependencies, status, ownership, outputs, and events are persisted.
- [ ] Work can pause, resume, cancel, and recover after interruptions.
- [ ] The user can see a live activity feed of agent actions and decisions.
- [ ] The system performs multiple internal plan/build/test/review cycles as needed.
- [ ] Conflicting edits are detected and resolved through explicit integration/review.

## 3. Planned specialist roles

- Project Director / Orchestrator
- Research and Roblox market analyst
- Game designer
- Luau programmer
- UI/UX designer
- World builder
- Image generation specialist
- 3D modeling specialist
- QA and playtest specialist
- Reviewer / integrator
- Game analytics specialist

Roles may be implemented as agent profiles using different compatible models; the design must not assume every role requires a separate paid service.

## 4. AI Connections

- [ ] Connect and disconnect supported cloud providers.
- [ ] Securely store credentials.
- [ ] Test connections and discover supported models/capabilities.
- [ ] Assign models/providers to agent roles.
- [ ] Track availability, errors, quotas, and usage where providers expose this data.
- [ ] Support configurable fallback among compatible free providers.
- [ ] Preserve task checkpoints and relevant context during provider handoff.
- [ ] Never silently use paid models or exceed a user-defined $0 cost policy.
- [ ] Pause and notify when no allowed free provider is available.

Potential providers mentioned during planning include Gemini, Groq, Cerebras, and OpenRouter. These are candidates only. Availability, API access, free quotas, terms, and tool-calling support must be verified before integration. Chat subscriptions and API credits are not interchangeable.

## 5. Roblox Studio connection

- [ ] Connect to Roblox Studio through a supported PC-side bridge/MCP integration.
- [ ] Investigate the user's existing Vinegar/Wine StudioMCP setup before recommending a replacement.
- [ ] Support a project file synchronization workflow, potentially using Rojo.
- [ ] Preserve backups and version history.
- [ ] Show connection health and actionable diagnostics.
- [ ] Support playtest start/stop and capture available logs/errors when technically supported.
- [ ] Provide a live preview of an actual Studio playtest where feasible, not a fake mock preview.
- [ ] Allow desktop and Android to observe the same project/playtest state when the PC is connected.

## 6. Sandbox and approvals

- [ ] Maintain isolated Sandbox and protected Main Project environments.
- [ ] Agents make experimental changes in Sandbox.
- [ ] QA and reviewer inspect sandbox output.
- [ ] Present diffs and a clear change summary to the user.
- [ ] Require explicit user approval before merging to Main Project.
- [ ] Provide version history and rollback.
- [ ] Sync approved project changes to Roblox Studio.
- [ ] Never publish the Roblox game automatically.

## 7. Image Studio and image agent

### Image Studio — thumbnails only
- [ ] Dedicated Image Studio section.
- [ ] Generate exactly five game-thumbnail options per generation request, subject to available free provider capacity.
- [ ] Display only game thumbnails in this section; no textures or general asset images.
- [ ] Let the user choose a favorite, request variations/regeneration, and save the selected thumbnail to the project.

### Background image generation agent
- [ ] Generate game-development assets such as textures, decals, surface details, and UI visual assets.
- [ ] Deliver assets to the relevant agents, such as World Builder and UI Designer.
- [ ] Validate dimensions, file format, transparency, and Roblox suitability before integration.
- [ ] Track asset prompts, versions, and project usage.

## 8. 3D modeling agent

- [ ] Create Roblox-suitable 3D models: props, furniture, decorations, buildings, modular environment pieces, and full environment elements.
- [ ] Support appropriate low-poly or higher-detail styles.
- [ ] Consider collision, topology, polygon count, scale, and runtime performance.
- [ ] Produce compatible export formats and a documented import path to Roblox Studio.
- [ ] Coordinate with World Builder, image agent, reviewer, and QA.
- [ ] Validate assets before they enter the main project.

## 9. Research and analytics

### Roblox ecosystem research
- [ ] Discover popular and rising Roblox experiences.
- [ ] Show player-count snapshots/history when reliable public data is available.
- [ ] Identify genre, mechanics, and competitor patterns.
- [ ] Compare selected experiences and surface emerging ideas.
- [ ] Clearly label source, timestamp, and data limitations.

### User's own games
- [ ] Show available live player counts, visits, engagement, retention, session duration, server activity, and performance/error metrics.
- [ ] Show revenue metrics only where supported by authorized Roblox data.
- [ ] Use official Roblox APIs/Open Cloud and optional in-game telemetry where appropriate.
- [ ] Respect permissions, platform limits, and player privacy.
- [ ] Never imply metrics are available if the relevant API or telemetry is not configured.

## 10. Knowledge and Obsidian

- [ ] Maintain shared project memory and reusable Roblox/Luau knowledge.
- [ ] Agents can create, update, and retrieve relevant notes automatically.
- [ ] User can inspect and edit notes.
- [ ] Support Obsidian-compatible Markdown vault synchronization and graph-linked notes.
- [ ] Avoid requiring manual note maintenance for normal agent workflows.

Suggested vault structure:

```
Aurora Knowledge/
├── 00 - Dashboard/
├── 01 - Roblox Knowledge/
│   ├── Luau/
│   ├── Roblox API/
│   └── Game Development/
├── 02 - Projects/
│   ├── Roblox Chess/
│   └── New Games/
├── 03 - AI Agents/
├── 04 - Game Research/
├── 05 - Development Logs/
├── 06 - Ideas/
└── 07 - Documentation/
```

## 11. Desktop and Android feature access

Android should expose all features that do not inherently require a desktop Studio session, including:
- Project creation and prompt submission
- Agent roster, conversations, and activity
- Task progress and notifications
- Approvals and sandbox diffs
- Knowledge browsing
- Code and documentation viewing/editing where practical
- Image Studio thumbnail generation and selection
- Research dashboards and available analytics
- Provider connections and settings

Studio-dependent actions are relayed through the connected desktop PC. If it is offline, Aurora must show that limitation clearly.

## 12. Cost and service limits

- [ ] Target $0 to build, install, and operate.
- [ ] No mandatory subscription, paid API key, paid hosting plan, paid database, or paid agent tool.
- [ ] No surprise charges or automatic paid fallback.
- [ ] Use free/open-source software and free tiers where possible.
- [ ] Display quota/availability information where providers expose it.
- [ ] Pause safely when free capacity is exhausted.
- [ ] Explain that free services can impose quotas, sleep, change terms, or disappear; unlimited always-on cloud AI cannot be guaranteed.

## 13. Publishing rule — absolute

**Aurora Studio must never publish a Roblox experience automatically.**

It may build, test, debug, improve, save, and synchronize approved files to the user's Roblox Studio project. The user inspects the result and manually presses Publish in Roblox Studio when ready. No agent, automation, retry routine, or background process may bypass this rule.

## 14. Existing project context

The user's current Roblox project is a chess game. Its current opening UI has three buttons: two placeholders and Settings. The intended match experience includes a chessboard UI on the right, a shoulder-view scene of the player seated opposite an opponent, and a 3D board that animates moves made through the right-side UI board. Moves should be made only through that UI board.

Aurora itself must remain general-purpose and support creation of many types of Roblox games, not only chess.
