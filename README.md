# 🕉️ DharmaPath

**Ancient wisdom. Modern learning.**

Gamified spiritual learning app for the Hindu diaspora. Think Duolingo for Hindu mythology — short daily lessons, manhwa-style story chapters, and Dharmi, a warm mascot guide, built for 22–35 year olds in the diaspora who want to reconnect with their roots.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Mobile app | Expo SDK 51, React Native, TypeScript |
| Navigation | Expo Router |
| State | Zustand |
| Backend | Node.js, Express, TypeScript, Zod |
| Database + Auth | Supabase (PostgreSQL + RLS) |
| Storage | Supabase Storage (manhwa panels) |
| Payments | RevenueCat |
| Analytics | PostHog |
| Notifications | Expo Push Notification Service |
| Monorepo | Turborepo |

---

## Repo Structure

```
dharmapath/
├── app/          ← Expo React Native app
├── backend/      ← Express API
├── shared/       ← Shared TypeScript types
└── docs/         ← All documentation
```

---

## Getting Started

### Prerequisites

- Node.js >= 18, npm >= 10
- Expo CLI: `npm install -g expo-cli`
- Supabase project (free tier is fine)
- iOS Simulator, Android Emulator, or Expo Go

### Install

```bash
git clone https://github.com/your-org/dharmapath.git
cd dharmapath
npm install          # always from root, never inside workspaces
```

### Database setup

1. Supabase Dashboard → SQL Editor
2. Run `backend/supabase/migrations/001_initial_schema.sql`
3. Confirm 7 tables exist: `users`, `chapters`, `lessons`, `exercises`, `user_progress`, `sankalpa`, `user_exercise_responses`

### Environment variables

Copy `backend/.env.example` → `backend/.env` and fill in values.
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for where to find each key.

### Run in development

```bash
npm run dev            # starts backend + app in parallel
npm run backend:dev    # backend only — port 4000
npm run app:dev        # expo only — port 8081
```

---

## Documentation

| Doc | Contents |
|-----|----------|
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | Repo structure, backend layers, module organisation |
| [docs/API.md](docs/API.md) | All endpoints, request/response shapes, error codes |
| [docs/EXERCISES.md](docs/EXERCISES.md) | All 7 exercise types with full JSON specs |
| [docs/DHARMI.md](docs/DHARMI.md) | Mascot personality, dialogue keys, expression states |
| [docs/GAMIFICATION.md](docs/GAMIFICATION.md) | Punya points, Sankalpa system, milestones, achievements |
| [docs/SCREENS.md](docs/SCREENS.md) | All 36 screens with IDs and notes |
| [docs/DECISIONS.md](docs/DECISIONS.md) | Critical product decisions — read before building anything |
| [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) | EAS build, backend hosting, App Store requirements |
| [docs/FLOWS.md](docs/FLOWS.md) | Data & Backend flow diagrams (Mermaid) |
| [docs/LOGGING.md](docs/LOGGING.md) | Log format, levels, reading logs in dev and prod |


> **Start with [docs/DECISIONS.md](docs/DECISIONS.md).** It contains non-negotiable product rules that affect how every screen and endpoint is built.

---

© 2026 DharmaPath — Vishwajeet Patil & Kedar Mujumdar
