# Aurora Studio — Complete Delivery Checklist

This is the release gate. A feature is not complete because a screen exists; it must work end-to-end and have evidence.

## Foundation and product
- [x] Existing React/Vite/Capacitor project and purple mobile UI.
- [x] Existing Android debug build workflow.
- [x] Existing GitHub Releases update detection UI.
- [ ] Shared component system and responsive desktop/mobile layouts.
- [ ] Error, loading, empty, offline, and permission states across every feature.
- [ ] Accessibility, keyboard navigation, reduced motion, and performance pass.

## Identity and cloud
- [ ] Supabase project and production configuration.
- [ ] Google sign-in/sign-out/session restore on PC and Android.
- [ ] RLS policies verified with multiple accounts.
- [ ] Cloud projects, conversations, tasks, approvals, preferences, and project memory.
- [ ] Conflict-safe offline queue and cross-device sync.
- [ ] Export/delete account and data controls.
- [ ] Secrets never shipped in client builds.

## Desktop
- [ ] Tauri 2 PC application shell.
- [ ] Linux Mint x86_64 build and installation test.
- [ ] Windows x86_64 build and installation test.
- [ ] System-browser OAuth/deep-link flow.
- [ ] Secure credential storage and scoped filesystem permissions.
- [ ] Native notifications and app lifecycle.
- [ ] Signed desktop updater and rollback-safe installation.

## Android
- [x] Capacitor app scaffold and debug APK workflow.
- [ ] Google OAuth deep-link return.
- [ ] Secure session persistence.
- [ ] Production signing key stored outside repository.
- [ ] SHA-256/signature verification and Android installer handoff.
- [ ] Test upgrades over an installed prior release without losing data.
- [ ] Phone/tablet layout and lifecycle testing.

## Roblox development workflow
- [ ] Studio bridge pairing and authenticated PC connection.
- [ ] Diagnose StudioMCP with Vinegar/Wine; document supported connection path.
- [ ] Project discovery, safe file read/write, and live status.
- [ ] Sandbox and Main Project separation.
- [ ] Diff review, explicit approval, merge, rollback.
- [ ] Playtest start/stop, logs, errors, and supported observations.
- [ ] Publishing excluded from all automated tool permissions.

## AI and agent system
- [ ] Cloud provider adapters and secure key handling.
- [ ] Free-tier/cost policy enforcement before every request.
- [ ] Project Director and specialist agents.
- [ ] Shared task graph, messages, artifacts, dependencies, and checkpoints.
- [ ] One/two-prompt intake, design document, plan, and autonomous internal cycles.
- [ ] Code generation and safe sandbox changes.
- [ ] Research, game design, Luau, UI, world, image, 3D, QA, review, analytics roles.
- [ ] Provider fallback with preserved task state; pause when permitted free capacity ends.
- [ ] Transparent activity feed and user controls (pause/resume/cancel).

## Assets, knowledge, and analytics
- [ ] Image generation adapter and asset validation.
- [ ] 3D asset pipeline, validation, and Roblox import workflow.
- [ ] Project memory and searchable knowledge base.
- [ ] Optional Obsidian-compatible Markdown sync with conflict handling.
- [ ] Roblox public-game research and trend dashboards.
- [ ] Owner-authorized game analytics and in-game telemetry integration.
- [ ] Metrics provenance, freshness, and unavailable states.

## Release and quality gates
- [ ] Automated typecheck, lint, unit, integration, and security checks.
- [ ] Backend migration and RLS tests.
- [ ] PC and Android end-to-end tests using separate accounts/devices.
- [ ] Verify same account sees same progress on both platforms.
- [ ] Verify project data survives update/reinstall where platform guarantees permit.
- [ ] Signed platform assets, checksums, release notes, and update metadata.
- [ ] Install/upgrade/rollback test on every supported platform.
- [ ] Update README and status docs with actual tested capabilities.
- [ ] Publish a single coordinated stable release only after all release gates pass.

## Owner-provided setup (cannot be safely fabricated)
- [ ] Supabase project URL and public anon/publishable key in repository secrets.
- [ ] Google OAuth client ID/secret configured in Google Cloud and Supabase.
- [ ] Android application ID/package signing keystore and passwords in encrypted secrets.
- [ ] Tauri updater signing key in encrypted secrets.
- [ ] Optional Windows code-signing certificate.
- [ ] Roblox account/project authorization and a PC with Roblox Studio for bridge/playtest testing.
- [ ] Optional provider API keys; only providers whose allowed usage is genuinely free should be enabled.
- [ ] Optional Obsidian vault location and explicit sync permission.

Never place any secret in this checklist, source code, issue, or chat.
