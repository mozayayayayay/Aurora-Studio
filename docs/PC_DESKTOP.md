# PC Desktop Application

## Target
A polished desktop application for Windows and Linux (Linux Mint first), sharing the same React client and cloud account as Android. Desktop is not a separate data silo.

## Planned shell
Tauri 2 with the existing Vite/React frontend. Keep privileged filesystem and process operations inside narrowly scoped Rust commands. The desktop app must never expose arbitrary shell execution to model-generated content.

## Desktop capabilities
- Full workspace UI with keyboard shortcuts and resizable panels.
- Google sign-in using the system browser and a verified deep-link return.
- Secure session storage using OS facilities where supported.
- Roblox Studio bridge pairing, health, reconnect, and project selection.
- Sandboxed file changes, diff viewer, approvals, rollback checkpoints.
- Logs, playtest observations, task activity, and artifact management.
- Native notifications for approvals, completed tasks, blockers, and updates.
- Signed installers and integrity-checked in-place updates.
- Preserve user data and settings across application updates.

## Update requirements
Use GitHub Releases as the distribution channel. Desktop checks on launch and on demand, compares semantic versions, displays release notes, downloads the correct OS/architecture asset, verifies its signature/checksum, and applies the update through the Tauri updater plugin. Publish update metadata and signed artifacts. Do not claim an update is secure until signing keys and signature verification are configured.

## Build targets
- Linux x86_64: AppImage and/or .deb, selected after validating the Tauri dependencies.
- Windows x86_64: signed installer.
- Android remains a separate Capacitor package but uses the same frontend and cloud services.

## Owner setup still required
- Desktop updater signing private/public key pair (private key stored only as GitHub Actions secret).
- Windows code-signing certificate if trusted publisher identity is desired.
- OAuth redirect/deep-link registration.
- Linux build dependencies and release testing on Linux Mint.
