# Aurora Studio — Update System

## M4 behavior to preserve
The M4 launcher updater established these expectations: GitHub Releases as the update source; semantic version comparison; current/latest version and release notes in the existing Updates page; a single update action with visible progress; in-place updates instead of repeated manual reinstall; integrity verification; safe interrupted-download handling; and preservation of user data/settings. M4 also called for bounded parallel downloads and reuse of already verified files when downloading multi-file payloads.

## Android
1. Check the latest GitHub Release on app launch and on demand.
2. Compare its tag with the installed app version.
3. Display release notes, release date, and Android APK availability.
4. Download the APK with visible progress.
5. Verify its SHA-256 against a checksum manifest.
6. Hand the APK to Android's package installer.
7. Let Android ask the user to confirm installation; silent self-install is not available to an ordinary app.
8. Keep the same application ID and signing certificate across releases so the OS accepts upgrades and preserves app-private data.

The signing keystore must remain outside Git and be provided to release automation using encrypted secrets. A debug APK is for testing, not a production upgrade channel unless signed consistently.

## Desktop
PC port and testing are deferred. The planned desktop updater should use signed in-place updates from GitHub Releases, show progress and release notes, validate package integrity/signatures, safely replace application files, restart, and preserve user data. Linux and Windows packages are intended; exact implementation depends on the selected desktop shell.

## Release contract
Each release should have a semantic version tag, human-readable release notes, platform binaries, and SHA-256 checksums. Never publish an unsigned or differently signed APK as an upgrade release. Never commit signing keys.

## Status
- [x] Mobile Updates page.
- [x] Check latest GitHub Release on launch.
- [x] Manual refresh and semantic version comparison.
- [x] Release notes and APK detection.
- [x] APK download progress UI.\n- [ ] Validate release APK signing consistency and Android installer handoff.
- [x] Android debug APK CI artifact.
- [ ] Native checksum verification and package-installer handoff.
- [ ] Protected signing key and signed Android release pipeline.
- [ ] Desktop signed in-place updater.
- [ ] End-to-end upgrade test preserving projects and settings.
