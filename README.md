# Aurora Studio

A free, cloud-powered AI Roblox game-development studio.

**Current milestone: Android mobile prototype.** The mobile-first React + Vite + Capacitor app is in development. The first Android debug APK has been built successfully through GitHub Actions. The PC port is deferred until the owner is ready to test it.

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

## Project documentation

- [Vision](docs/PROJECT_VISION.md)
- [Requirements](docs/REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Agent system](docs/AGENT_SYSTEM.md)
- [Roadmap](docs/ROADMAP.md)
- [Project status](docs/PROJECT_STATUS.md)
- [Decision log](docs/DECISIONS.md)
- [Cost and security](docs/COST_AND_SECURITY.md)

## Important constraints

- AI agents and inference are cloud-hosted; no local AI models or agents.
- Target $0 operation; no surprise paid usage. Pause when free quotas are exhausted.
- Agent changes require owner approval before merging into the main project.
- Aurora must never publish a Roblox experience automatically.
