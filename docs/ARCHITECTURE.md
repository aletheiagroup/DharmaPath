# Architecture

---

## Repo structure

```
dharmapath/
├── turbo.json
├── package.json                ← workspace definitions
│
├── app/
│   ├── src/
│   │   ├── app/                ← Expo Router screens
│   │   ├── components/
│   │   │   ├── atoms/          ← Button, Input, Badge, Icon
│   │   │   ├── molecules/      ← Card, ListItem, DharmiDialogue
│   │   │   └── organisms/      ← ExercisePlayer, LessonCard, StreakCalendar
│   │   ├── stores/             ← Zustand stores
│   │   ├── hooks/              ← custom hooks
│   │   ├── lib/                ← supabase client, utils
│   │   └── constants/          ← colors, fonts, dharmiDialogues.ts
│   └── assets/
│       ├── dharmi.svg
│       └── animations/dharmi.json
│
├── backend/
│   ├── src/
│   │   ├── routes/             ← one file per feature
│   │   ├── middleware/
│   │   │   ├── auth.ts         ← validates Supabase JWT
│   │   │   └── errorHandler.ts
│   │   ├── lib/
│   │   │   └── supabase.ts     ← Supabase client
│   │   └── index.ts
│   └── supabase/
│       └── migrations/
│           └── 001_initial_schema.sql
│
├── shared/
│   └── src/
│       └── index.ts            ← all shared TypeScript types
│
└── docs/                       ← you are here
```

---

## System Overview

DharmaPath is a distributed system designed for resilience and scalability.

1. **Mobile Client (Expo)**: Handles the UI/UX, local lesson caching (SQLite), and state management (Zustand).
2. **Backend API (Express)**: A stateless, modular API that orchestrates business logic, AI interactions, and database commands.
3. **Infrastructure (Supabase)**: Provides PostgreSQL storage, Real-time persistence, and secure Authentication (JWT + RLS).
4. **AI Layer (Anthropic)**: Powering Dharmi's personality and reflective learning through Claude 3.5 Sonnet.

---

## Backend Layer Pattern: Modular Production Architecture

Our backend follows a strict **Modular Layered Architecture** to ensure maintainability as the feature set grows.

```text
Request → Tracing → Auth → [Module]
                              ├── Route (Validation)
                              ├── Controller (Orchestration)
                              └── Service (Business Logic + Supabase)
```

| Layer | Responsibility |
|-------|----------------|
| **Route** | Defines the endpoint and applies Zod validation schemas. |
| **Controller** | Extracts parameters from the Request and maps them to Service calls. Handles response formatting. |
| **Service** | The "Brain". Handles all business rules, calculations (Punya/Streaks), and database interaction. |
| **Middleware** | Global concerns like `requestId` tracing, `requestLogger`, and `errorHandler`. |

For visual data flows, see **[FLOWS.md](FLOWS.md)**.


---

## Zustand stores

| Store | Contents |
|-------|----------|
| `userStore` | User profile, auth state, onboarding data |
| `progressStore` | Lesson progress, Punya balance |
| `sankalpStore` | Sankalpa state, milestone tracking |
| `lessonStore` | Current lesson, exercise index, session state |

---

## Offline caching

Lesson content is cached locally using Expo SQLite. Cache is populated when the user first loads a lesson. Progress syncs to Supabase when connection returns.

---

## Manhwa panel storage

Panels live in Supabase Storage bucket `manhwa-panels`.

Path pattern: `/{chapter_id}/{panel_number}.jpg`
Example: `/itihaasa_ch01/001.jpg`

The `chapters.manhwa_available` column is `true` when panels are uploaded. The manhwa reader only renders if this is true.

---

## Content paths

| Path ID | Name | V1 Status |
|---------|------|-----------|
| `itihaasa` | Itihaasa 🏛️ | **Active** |
| `leela` | Leela 🕉️ | Coming soon |
| `utsav` | Utsav 🪔 | Coming soon |
| `sadhana` | Sadhana 🙏 | Coming soon |
| `tirtha` | Tirtha 🛕 | Coming soon |
| `darshan` | Darshan 📖 | Coming soon |

Itihaasa: 7 chapters, 42 lessons, ~300 exercises covering the Mahabharata.
