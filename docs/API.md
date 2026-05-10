# API Reference

Base URL (development): `http://localhost:4000`

All routes except `/auth/*` require `Authorization: Bearer <supabase_jwt>`.

---

## Auth

| Method | Route | Body | Response |
|--------|-------|------|----------|
| `POST` | `/auth/register` | `{ email, password, name }` | `{ user, session }` |
| `POST` | `/auth/login` | `{ email, password }` | `{ user, session }` |

---

## User

| Method | Route | Response |
|--------|-------|----------|
| `GET` | `/user/profile` | User object |
| `GET` | `/user/progress` | Array of user_progress rows |

---

## Content

| Method | Route | Response |
|--------|-------|----------|
| `GET` | `/paths` | Array of paths with chapter counts |
| `GET` | `/paths/:id/chapters` | Array of chapters for this path |
| `GET` | `/chapters/:id/lessons` | Array of lessons with status per user |
| `GET` | `/lessons/:id` | Lesson object with exercises array |

---

## Gamification

| Method | Route | Body | Response |
|--------|-------|------|----------|
| `POST` | `/lessons/:id/complete` | `{ punya_earned }` | Updated user_progress + sankalpa |
| `POST` | `/exercises/:id/respond` | `{ response_json, is_correct, time_taken_seconds }` | Created user_exercise_response |

---

## Sankalpa

| Method | Route | Response |
|--------|-------|----------|
| `GET` | `/sankalpa` | Current sankalpa state |
| `POST` | `/sankalpa/vishrama` | Updated sankalpa — errors if limit reached |

---

## Error responses

All errors follow this shape:

```json
{
  "error": "Human-readable message",
  "code": "MACHINE_READABLE_CODE"
}
```

| Code | When |
|------|------|
| `UNAUTHORIZED` | Missing or invalid JWT |
| `NOT_FOUND` | Resource doesn't exist |
| `VALIDATION_ERROR` | Invalid request body |
| `VISHRAMA_LIMIT_REACHED` | User has used 2 Vishrama this month |
| `LESSON_ALREADY_COMPLETE` | Lesson already marked complete |
