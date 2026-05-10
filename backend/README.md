# Backend Technical Documentation

This backend is designed for production scale using a modular approach.

## 📂 Directory Structure

```text
src/
├── modules/          # Domain logic (User, Lessons, Exercises, etc.)
│   └── user/
│       ├── routes.ts      # Endpoint definitions & Validation
│       ├── controller.ts  # HTTP Orchestration
│       ├── service.ts     # Business Logic & DB Calls
│       └── schema.ts      # Zod validation logic
├── middleware/       # Global filters (Auth, Logging, Error Handling)
├── lib/              # Infrastructure clients (Supabase, Claude)
├── utils/            # Utility helpers (Logger, AppError)
└── index.ts          # Server entry point
```

## 🛡 Security & Authentication

- **Supabase Auth**: We use Supabase JWTs. The `requireAuth` middleware validates these and attaches `userId` to the request.
- **RLS**: Row-Level Security is enabled in Supabase. The `supabaseAdmin` client is used in the backend to manage operations, but API keys are strictly separated.

## 📝 Logging & Tracing

- **Request IDs**: Every request gets a trace ID in the `X-Request-ID` header.
- **Structured Logs**: Use `logger.info("Message", { meta })`.
- **Performance**: Service methods are instrumented to measure DB latency.

## ❌ Error Handling

Always throw `AppError` from services or controllers. 
```typescript
throw new AppError('Resources not found', 404);
```
The global `errorHandler` middleware catches these and returns a structured JSON response.

## 🤖 Dharmi Integration

The `DharmiService` manages prompts for Claude.
- **Thinking Delay**: A mandatory 2.5s delay is applied for reflective exercises to ensure the user feels Dharmi is genuinely contemplating their response.
- **Personality**: Encoded in the system prompt. Never change this without team review.
