# Aurora Studio — Project Status

_Last updated: 2026-12-12_

## Overall state
**Mobile prototype built successfully.** The owner authorized the mobile port now; PC implementation and testing remain deferred.

## Confirmed constraints
- Cloud-hosted AI agents only; no local AI models or autonomous local agents.
- $0 operating target; never silently use paid services.
- Sandbox changes require owner approval before merging to Main Project.
- Aurora must never publish Roblox experiences automatically.
- GitHub repository is the source of truth.
- Android and desktop should share a consistent GitHub Releases update experience.
- Official brand icon: dark cosmic-purple rounded square with a luminous geometric “A”, orbital swoosh, aurora ribbons, and star accents. Keep this identity consistent across PC, Android, and web surfaces.

## Completed
- [x] React + Vite + Capacitor mobile-first app scaffold.
- [x] Responsive dark Aurora Studio interface.
- [x] Overview, Projects, Agents, AI Connections, Updates, and Settings screens.
- [x] Local project draft creation for UI testing (not cloud sync).
- [x] GitHub Releases latest-version check on app launch and manual refresh.
- [x] Release notes and Android APK asset detection.
- [x] APK download progress UI.
- [x] TypeScript/Vite production build passed in GitHub Actions.
- [x] Capacitor Android project generation and sync passed.
- [x] Gradle debug APK build passed.
- [x] Test APK uploaded as GitHub Actions artifact: aurora-android-debug.
- [x] Android CI workflow configured with explicit SDK packages.
- [x] Established Aurora's official purple cosmic “A” app-icon direction and applied a matching vector mark to the web app favicon and install manifest.

## Mobile layout update (v0.1.3-preview.1)
- [x] Respect Android camera/display cutout safe areas.
- [x] Fit mobile sections into a fixed viewport with no page scrolling.
- [x] Compact cards, navigation, and section spacing for phone screens.
- [x] Remove leftover green-tinted surfaces and accents; use purple/neutral palette.

## Next
- [ ] Test the APK on the owner's Android device and fix UI/device issues.
- [x] Generate native Android launcher icon assets from the Aurora brand artwork during CI, including density-specific and adaptive launcher icons.
- [ ] Add native Android checksum verification and package-installer handoff.
- [ ] Configure protected Android signing for upgrade-compatible releases.
- [ ] Build cloud backend and real account/project sync.
- [ ] Implement AI provider connections and real agent orchestration.

## Deferred
- PC desktop port and end-to-end testing.
- Desktop signed in-place updater and installers.
- Roblox Studio bridge and playtest integration.
- Sandbox/main merge workflow.
- Image and 3D generation integrations.
- Roblox research/analytics and Obsidian sync.

## Truthful feature status
This is an early mobile UI prototype. Project drafts are stored locally on the device. Cloud sync, real AI agents, provider connections, Roblox Studio control, and native verified in-place APK installation are not yet implemented. The current test APK is a debug build, not a production update package.

## Guardrails
- Never automatically publish a Roblox experience.
- Never merge agent changes into Main Project without approval.
- Never silently use paid providers or services.
- Update this file after each meaningful milestone.
