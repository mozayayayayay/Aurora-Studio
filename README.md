# Aurora Studio

A free, cloud-powered AI Roblox game-development studio.

**Current milestone: shared PC + Android foundation.** The existing React + Vite + Capacitor client is being extended with a Tauri desktop app and shared cloud identity. A prior Android debug UI preview exists; it is not a production release.

## Try the Android prototype

1. Open the [latest Android build workflow](https://github.com/mozayayayayay/Aurora-Studio/actions/workflows/android-build.yml).
2. Open the newest successful run.
3. Download the `aurora-android-debug` artifact.
4. Extract the ZIP and install the APK on your Android device. This is a debug/testing build.

## Current mobile screens

- Overview dashboard
- Projects (local prototype drafts)
- AI agents (planned-role preview)
- AI Connections (provider setup preview)
- Updates (GitHub Releases check, release notes, APK download progress)
- Settings

## Development

```bash
npm install
npm run dev
```

Build the web client:

```bash
npm run build
```

Generate and sync the Android project:

```bash
npx cap add android
npx cap sync android
```

Build a debug APK:

```bash
cd android
./gradlew assembleDebug
```

## Update system

The mobile Updates page checks GitHub Releases on launch and on demand. Production APK updates still require native checksum verification, a protected and consistent signing key, and Android's installer confirmation. Desktop signed in-place updates are planned for the PC port. See [the updater design](docs/UPDATE_SYSTEM.md).

## Account and cloud setup

Google login and cross-device progress use Supabase Auth + PostgreSQL with Row Level Security. See [account and sync setup](docs/ACCOUNT_AND_SYNC.md). The client intentionally keeps Google sign-in disabled until the owner supplies the Supabase project URL/public key and configures Google OAuth. No service-role key belongs in the app.

## PC desktop

The PC target is Tauri 2 for Linux Mint and Windows. See [desktop requirements](docs/PC_DESKTOP.md). The desktop updater must use signed releases and preserve local data.

## Delivery checklist

Track every feature and owner-provided setup item in [the complete implementation checklist](docs/IMPLEMENTATION_CHECKLIST.md).

## Project documentation

- [Vision](docs/PROJECT_VISION.md)
- [Requirements](docs/REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Agent system](docs/AGENT_SYSTEM.md)
- [Roadmap](docs/ROADMAP.md)
- [Project status](docs/PROJECT_STATUS.md)
- [Decision log](docs/DECISIONS.md)
- [Cost and security](docs/COST_AND_SECURITY.md)
- [Account and sync](docs/ACCOUNT_AND_SYNC.md)
- [PC desktop](docs/PC_DESKTOP.md)
- [Implementation checklist](docs/IMPLEMENTATION_CHECKLIST.md)

## Important constraints

- AI agents and inference are cloud-hosted; no local AI models or agents.
- Target $0 operation; no surprise paid usage. Pause when free quotas are exhausted.
- Agent changes require owner approval before merging into the main project.
- Aurora must never publish a Roblox experience automatically.
