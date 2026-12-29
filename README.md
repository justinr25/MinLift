# MinLift

A high-contrast minimalist, offline-capable universal (iOS, Android, Web) workout and weightlifting logging application designed for rapid, zero-friction in-gym tracking.

---

## Tech Stack

- **Frontend Framework:** Expo (SDK 57) + Expo Router (Universal React Native & Web)
- **Language:** TypeScript (Strict Mode)
- **Styling & Design System:** NativeWind v4 (Tailwind CSS) + Apple Human Interface Guidelines (HIG)
- **Backend & Database:** Supabase (PostgreSQL 15, Row Level Security, Supabase Auth)
- **State Management:** Zustand with local storage persistence
- **Local Development:** Supabase CLI + Docker + Apple Xcode iOS Simulator

---

## Prerequisites

1. Node.js (see `.nvmrc`) and npm
2. Docker Desktop (running in the background for local Supabase)
3. Xcode and iOS Simulator (for running the simulated iPhone on macOS)

---

## Development Workflow

From the project root, run `nvm use` if you use nvm, then `npm ci` to install dependencies.

### Step 1: Start Local Supabase (Backend)

Ensure Docker Desktop is running, then execute in the project root:

```bash
npx supabase start
```

Starts local PostgreSQL, Supabase Auth, and the local web dashboard.

- **Supabase Studio (Web UI):** Open `http://localhost:54323` in a browser to view database tables, execute SQL queries, and inspect authentication users.

---

### Step 2: Start Expo (Frontend) and Open iOS Simulator

In the project root, execute:

```bash
npx expo start
```

When the interactive Expo terminal menu appears, press `i` on the keyboard:

- Expo will launch the iOS Simulator on macOS.
- The development client installs and loads code with instant fast refresh.

Alternatively, execute `npx expo start --ios` to launch the simulator directly.

---

## Expo Terminal Keyboard Shortcuts

While `npx expo start` is running in the terminal:

| Key | Action              | Description                                               |
| :-: | :------------------ | :-------------------------------------------------------- |
| `i` | Open iOS Simulator  | Launches virtual iPhone running live application on macOS |
| `w` | Open in Web Browser | Opens React Native Web build in browser                   |
| `r` | Reload Application  | Triggers an immediate bundle reload                       |
| `j` | Open Debugger       | Opens Chrome DevTools debugger                            |
| `c` | Clear Console       | Clears terminal log output                                |

---

## Supabase CLI Reference

| Task            | Command                       | Description                                                        |
| :-------------- | :---------------------------- | :----------------------------------------------------------------- |
| Start Database  | `npx supabase start`          | Initializes local database and authentication containers in Docker |
| Stop Database   | `npx supabase stop`           | Pauses containers when development session ends                    |
| Reset and Seed  | `npx supabase db reset`       | Re-executes all migrations and seeds default data                  |
| Status and Keys | `npx supabase status`         | Displays local API URL (`http://localhost:54321`) and anon key     |
| Web Dashboard   | Open `http://localhost:54323` | Visual table editor, SQL editor, and user inspector                |

---

## Local checks and CI

Run `npm run check` before committing code. It runs the following checks in order and stops at the first failure. They work without Docker, app credentials or a simulator.

| Command                | Checks                                   |
| ---------------------- | ---------------------------------------- |
| `npm run typecheck`    | Strict TypeScript                        |
| `npm run lint`         | Expo ESLint rules, including React Hooks |
| `npm run format:check` | Prettier formatting                      |
| `npm run test:unit`    | Jest unit tests with the Expo preset     |

Use `npm run lint:fix` or `npm run format` to apply fixes, then review the diff. ESLint tracks existing React Hook findings by file and rule in `eslint-suppressions.json`. When fixing those findings, run `npx eslint . --prune-suppressions` and review the reduced counts.

GitHub Actions runs `npm ci` and `npm run check` on Ubuntu for pull requests and pushes to `main`. A direct push is checked after it lands. CI does not deploy the app.

## Integration tests

Start a disposable local Supabase stack and confirm the test client points to it. These tests create accounts and write workout data. Run `npm run test:integration` for all four suites or choose one:

```bash
npm run test:workout        # Workout setup, set logging and saving
npm run test:history        # History and workout edits
npm run test:exercises      # Exercise catalog, notes and templates
npm run test:profile-sync   # Profile, volume stats and offline sync
```

---

## Project Structure

```
MinLift/
├── app/                        # Expo Router file-based routes
│   ├── (auth)/                 # Authentication screens (Sign In, Sign Up)
│   ├── (tabs)/                 # Universal 5-Tab Navigation (Permanently Pinned Tab Bar)
│   │   ├── _layout.tsx         # Bottom tab bar with active indicator dot
│   │   ├── index.tsx           # Home Dashboard (Wireframe 3)
│   │   ├── workout/            # Nested workout stack (Idle, select location/type, live logger)
│   │   ├── history/            # Nested history stack (History feed index, interactive detail editor)
│   │   ├── exercises/          # Nested exercise catalog stack (Catalog index, exercise detail)
│   │   └── profile.tsx         # Profile & Settings (Wireframe 11: 5-bar volume, unit toggle, sync)
│   └── _layout.tsx             # Root layout with SafeAreaProvider, auth listener, and global CSS
├── src/
│   ├── components/
│   │   ├── ui/                 # Atomic UI primitives (PrimaryButton, HeroStartButton, SetRow, etc.)
│   │   └── workout/            # Domain components (ExerciseLoggerCard, AddExerciseSheet, Timer)
│   ├── hooks/                  # Custom hooks (useWorkoutTimer, useOfflineSync)
│   ├── lib/                    # Supabase client and offline mutation queue (offline-queue.ts)
│   ├── stores/                 # Zustand stores (auth, active-workout, workout, exercise, sync)
│   └── types/                  # TypeScript database definitions (database.ts)
├── scripts/                    # Integration tests for workouts, history, exercises and sync
├── supabase/
│   ├── migrations/             # SQL schema migrations (profiles, workouts, sets, exercises, etc.)
│   └── seed.sql                # Default seed data (Push, Pull, Legs)
├── tailwind.config.ts          # NativeWind monochrome design tokens
└── tsconfig.json               # TypeScript strict mode configuration
```
