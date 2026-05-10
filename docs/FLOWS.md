# System & Data Flows

This document visualizes the core technical flows within DharmaPath.

## 1. Lesson Completion Flow (Data Persistence)

When a user finishes a lesson, multiple systems must synchronize.

```mermaid
sequenceDiagram
    participant App as Expo App (Zustand)
    participant API as Backend (Express)
    participant DB as Supabase (PostgreSQL)

    App->>API: POST /lessons/:id/complete { punya_earned }
    API->>API: Validate & Tracing
    API->>DB: Update user_progress (set status='completed')
    API->>DB: Fetch current sankalpa
    API->>DB: Update sankalpa (bump streak, update last_date)
    DB-->>API: Success (New Streak, Punya Total)
    API-->>App: 200 OK (Updated Progress + Sankalpa Data)
    App->>App: Sync progressStore & sankalpStore
    App->>App: Trigger Dharmi Celebration UI
```

## 2. Backend Modular Layer Flow

Our production architecture separates transport, orchestration, and business logic.

```mermaid
graph TD
    REQ[HTTP Request] --> TRC[Middleware: Tracing & Auth]
    TRC --> VAL[Route: Zod Validation]
    VAL --> CTRL[Controller: Orchestration]
    CTRL --> SERV[Service: Business Logic]
    SERV --> DB[(Supabase / External API)]
    DB --> SERV
    SERV --> CTRL
    CTRL --> RES[HTTP Response]

    subgraph Error Handling
    SERV -.-|throw AppError| ERR[Global Error Handler]
    ERR --> RES
    end
```

## 3. Dharmi AI Reflection Flow

The "simulated thinking" ensures a meditative experience.

```mermaid
sequenceDiagram
    participant User
    participant App
    participant API
    participant AI as Claude 3.5 Sonnet

    User->>App: Submits Reflection Response
    App->>API: POST /dharmi/message
    API->>API: Start Timer (T0)
    API->>AI: Request (Context + Message)
    AI-->>API: Response (Reply String)
    API->>API: Check Elapsed Time
    alt Time < 2.5s
        API->>API: Sleep (2.5s - Elapsed)
    end
    API-->>App: 200 OK { reply }
    App->>User: Display Dharmi's Wisdom
```

## 4. Offline Content Flow

DharmaPath prioritizes accessibility in areas with poor connectivity.

```mermaid
graph LR
    User -->|Open Lesson| Cache{Local Cache?}
    Cache -->|Yes| App[Display Content]
    Cache -->|No| Internet{Internet?}
    Internet -->|Yes| API[Fetch Path/Chapters]
    API --> Sync[Save to SQLite]
    Sync --> App
    Internet -->|No| Error[Show Dharmi Offline Message]
```
