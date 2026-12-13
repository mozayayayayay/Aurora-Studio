# Aurora Studio — Project Status

_Last updated: 2026-12-13_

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

## Minimal home redesign (next preview)
- [x] Remove the promotional hero, overview statistics, decorative panels, and redundant explanatory copy from Home.
- [x] Make Home contain only Projects and Progress sections.
- [x] Keep detailed areas such as Agents, AI Connections, Updates, and Settings in their own navigation sections.
- [x] Show honest draft progress states; real task-based progress depends on the upcoming project/agent backend.

## Mobile refresh (v0.1.4-preview.1)
- [x] Rework the phone UI with a quieter charcoal/purple palette, simpler cards, and less decorative clutter.
- [x] Keep the mobile layout fixed to the viewport and respect Android display cutouts.
- [x] Simplify bottom navigation to Home, Projects, Agents, Updates, and Settings; AI Connections remains in the drawer.
- [x] Add Capacitor filesystem and native file-opening support for APK handoff.
- [x] Verify APK SHA-256 before opening the Android installer.
- [x] Add Android package-installer permission to generated manifest.
- [x] Generate SHA-256 sidecar in Android CI artifact.

## Next
- [ ] Test the redesigned APK on the owner's Android device and adjust screen-specific spacing.
- [ ] Configure persistent Android release signing and publish APK plus checksum as GitHub Release assets.
- [x] Generate native Android launcher icon assets from the Aurora brand artwork during CI, including density-specific and adaptive launcher icons.
- [x] Add native Android checksum verification and package-installer handoff.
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
This is an early mobile UI prototype. Project drafts are stored locally on the device. Cloud sync, real AI agents, provider connections, Roblox Studio control, and production-signed release distribution are not yet implemented. The preview updater now verifies APK checksums and hands verified files to Android's installer; physical-device upgrade testing and persistent release signing remain outstanding. The current test APK is a debug build, not a production update package.

## Guardrails
- Never automatically publish a Roblox experience.
- Never merge agent changes into Main Project without approval.
- Never silently use paid providers or services.
- Update this file after each meaningful milestone.
