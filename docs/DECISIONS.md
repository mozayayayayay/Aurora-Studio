# Aurora Studio — Decision Log

## Confirmed decisions
- D-001: Project name is Aurora Studio.
- D-002: GitHub repository is the source of truth for requirements, architecture, status, decisions, and progress.
- D-003: No implementation before explicit authorization. Owner authorized mobile implementation on 2026-12-12; PC implementation/testing remains deferred.
- D-004: AI inference and autonomous agents are cloud-only. PC may run the Roblox Studio connector, not local AI.
- D-005: $0 target; no surprise paid usage. Pause when free capacity is exhausted.
- D-006: Never publish Roblox experiences automatically. Owner publishes manually in Studio.
- D-007: Agents work in Sandbox; owner approval is required before merging into Main Project.
- D-008: Image Studio shows game thumbnails only and generates five options; general game assets use a separate image agent.
- D-009: Include a Roblox-compatible 3D modeling agent.
- D-010: Plan Linux Mint desktop and Android APK with shared cloud state.
- D-011: Start mobile-first implementation now; defer PC port implementation/testing until owner is ready. Accepted 2026-12-12.
- D-012: Shared GitHub Releases update center for Android and PC, with versions, notes, progress, integrity checks, safe in-place upgrades, and data preservation. Android installation requires OS confirmation. Accepted 2026-12-12.

## Open decisions
- Cloud backend, database, storage, and hosting within the $0 policy.
- Authentication and secure provider-secret storage.
- Provider capability/fallback matrix and orchestration design.
- Studio bridge compatibility with Vinegar/Wine and sync strategy.
- Android signing key and protected release configuration.
- Native Android download/checksum/installer implementation.
- Desktop shell and signed updater.
- Free image/3D generation and Obsidian synchronization.

## Decision rules
Do not silently convert proposals into requirements. Manual publishing, explicit merge approval, and no paid usage remain hard constraints.
