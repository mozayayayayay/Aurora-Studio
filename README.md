# Aurora Studio

**A free, cloud-powered AI Roblox game-development studio.**

Aurora Studio is a planned standalone development platform for creating, coordinating, testing, and improving Roblox games with collaborating AI agents. It is intended to provide a polished desktop experience on Linux Mint and a companion Android APK, backed by shared cloud services and project state.

> **Project status: Planning only.** No application implementation has been authorized. Do not begin coding until the owner explicitly says **GO** or **build**.

## Core principles

- Cloud-hosted AI agents; no local AI models or local AI inference agents.
- A simple, polished interface with sophisticated orchestration behind it.
- Specialized agents that communicate, share context, delegate, review, and recover work.
- A safe sandbox-first workflow; the stable project is protected until the user approves changes.
- Roblox Studio remains the destination for project files and playtesting.
- **Never publish a Roblox experience automatically.** The user must publish manually in Roblox Studio.
- $0 target: no required subscriptions, paid API keys, paid hosting, or surprise charges. If free quotas or services are unavailable, pause and explain rather than incur costs.
- Requirements, architecture, decisions, status, and progress are tracked in this repository.

## Planned capabilities

- Autonomous game-development workflows initiated with one or two high-level prompts.
- Multi-agent planning, implementation, asset creation, testing, review, and integration.
- AI Connections hub for provider setup, model assignment, health checks, quotas, and safe fallback.
- Roblox Studio integration through a PC-side bridge/MCP and project synchronization.
- Live Studio playtest visibility and diagnostics where technically supported.
- Roblox trend research and analytics for the user's own games where official data access permits.
- Obsidian-compatible shared knowledge vault and graph-linked notes.
- Image Studio dedicated to generating five game-thumbnail options per request.
- Background image-generation agent for game assets.
- 3D modeling agent for Roblox-compatible models and environment assets.
- Responsive Android companion with shared cloud projects, agent activity, approvals, and analytics.

## Documentation

- [Project vision](docs/PROJECT_VISION.md)
- [Requirements](docs/REQUIREMENTS.md)
- [Proposed architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Project status](docs/PROJECT_STATUS.md)
- [Decision log](docs/DECISIONS.md)
- [Cost and security policy](docs/COST_AND_SECURITY.md)
- [Agent system](docs/AGENT_SYSTEM.md)

## Important constraints

A permanently unlimited cloud AI service and always-on cloud infrastructure cannot be guaranteed at $0. Free tiers have quotas, eligibility rules, uptime limits, and can change. Aurora must make those limits visible, support compatible free providers where possible, and stop safely when no permitted free capacity remains. It must never silently switch to a paid service.

## Current state

This repository currently records the plan. Implementation, provider selection, technical validation, and feature delivery have not started.
