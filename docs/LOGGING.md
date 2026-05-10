# Logging

---

## Log format

Structured JSON with request ID tracing on every request.

```json
{
  "timestamp": "2026-04-27T14:23:01.000Z",
  "level": "info",
  "requestId": "req_a1b2c3d4",
  "method": "POST",
  "path": "/lessons/itihaasa_ch01_l01/complete",
  "userId": "uuid",
  "duration": 142,
  "statusCode": 200
}
```

---

## Log levels

| Level | When |
|-------|------|
| `info` | All requests, successful completions |
| `warn` | Vishrama limit hit, invalid tokens, rate limiting |
| `error` | Unhandled exceptions, Supabase errors, 5xx responses |

---

## Reading logs in development

```bash
npm run backend:dev | npx pino-pretty
```

---

## Production

Forward stdout to your logging provider. Render, Railway, and Fly.io all have built-in log viewers. For structured search, forward to Logtail or Datadog.

Use `requestId` to trace a full request lifecycle across log lines.
