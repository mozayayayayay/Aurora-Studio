# Aurora Studio — Roadmap

**Implementation authorized on 2026-12-12.** This roadmap tracks the actual build sequence; completion requires test evidence.

## Phase 0 — Requirements and feasibility (current)
- [x] Create repository as project source of truth.
- [x] Record vision, constraints, requirements, and initial architecture.
- [ ] Confirm the remaining open product decisions with the owner.
- [ ] Validate free-tier assumptions for candidate services.
- [ ] Test the existing Roblox Studio bridge setup and alternatives.
- [ ] Validate cloud provider API access, tool calling, quotas, and terms.
- [ ] Validate Android and Linux Mint packaging approaches.
- [ ] Produce an implementation plan with realistic risks and milestones.

## Phase 1 — Foundation (only after explicit GO)
- [ ] Establish project structure and development workflow.
- [ ] Build secure account and project foundations.
- [ ] Implement shared cloud state and event delivery.
- [ ] Create desktop shell and responsive navigation.
- [ ] Create Android companion shell.
- [ ] Establish basic provider connection management and cost guardrails.

## Phase 2 — Agent orchestration
- [ ] Implement task graph, role profiles, messages, and activity feed.
- [ ] Implement provider adapters and capability checks.
- [ ] Add checkpointing, retries, pause/resume, and safe fallback.
- [ ] Add project knowledge and decision logging.

## Phase 3 — Roblox workflow
- [ ] Diagnose and connect Studio bridge.
- [ ] Implement isolated sandbox and protected main project.
- [ ] Add project sync, backups, diffs, approval, merge, and rollback.
- [ ] Add playtest control and diagnostics where supported.
- [ ] Enforce no-publish policy at the capability boundary.

## Phase 4 — Asset creation
- [ ] Add thumbnail-only Image Studio with five choices per request.
- [ ] Add background image asset agent and validation.
- [ ] Add 3D modeling workflow and Roblox-compatible export validation.

## Phase 5 — Research and analytics
- [ ] Add Roblox public trend research.
- [ ] Add authorized own-game analytics integrations.
- [ ] Add dashboards, graphs, freshness labels, and data provenance.

## Phase 6 — Knowledge and polish
- [ ] Add Obsidian vault sync and graph-friendly links.
- [ ] Polish animations, responsive layouts, accessibility, and performance.
- [ ] Add notifications and multi-project workflows as feasible.
- [ ] Validate desktop and Android feature parity.

## Phase 7 — Release readiness
- [ ] Security review and permission audit.
- [ ] Test recovery, provider exhaustion, offline PC, and sync conflicts.
- [ ] Test on the user's Linux Mint environment and Android device.
- [ ] Document installation, backup, troubleshooting, and limitations.
- [ ] User acceptance testing.
- [ ] Deliver build artifacts; user controls Roblox publishing.

## Release gates

A phase is not complete merely because code exists. It needs acceptance criteria, test evidence, updated documentation, and owner review. No phase may bypass the $0 policy or manual publishing rule.
