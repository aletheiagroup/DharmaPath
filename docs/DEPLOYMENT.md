# Deployment

---

## Environment variables

### Backend (`backend/.env`)

| Variable | Where to find it |
|----------|-----------------|
| `PORT` | Set to `4000` |
| `NODE_ENV` | `development` or `production` |
| `SUPABASE_URL` | Supabase Dashboard → Settings → API → Project URL |
| `SUPABASE_ANON_KEY` | Supabase Dashboard → Settings → API → `anon public` |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase Dashboard → Settings → API → `service_role` — never expose to frontend |
| `SUPABASE_JWT_SECRET` | Supabase Dashboard → Settings → API → JWT Settings |
| `ALLOWED_ORIGINS` | Comma-separated CORS origins |

### App (`app/.env`)

| Variable | Value |
|----------|-------|
| `EXPO_PUBLIC_SUPABASE_URL` | Same as backend SUPABASE_URL |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Same as backend SUPABASE_ANON_KEY |

Never commit `.env` to git.

---

## Backend hosting

Recommended: **Render** (connect GitHub repo, auto-deploys on push to main).

Alternatives: Railway, Fly.io.

Health check endpoint: `GET /health` → `{ "status": "ok" }`

Set all environment variables in the platform dashboard before first deploy.

---

## App — Expo EAS

```bash
npm install -g eas-cli
eas login
eas build --platform ios
eas build --platform android
eas submit --platform ios
eas submit --platform android
```

EAS config: `app/eas.json`

---

## App Store requirements

Before submitting:

- Privacy policy URL — required by both stores
- Apple Sign In — implemented in SCR-003, mandatory for iOS if any other social login exists
- Age rating — 12+ (mythology content)
- App Review notes — explain the spiritual learning context briefly
- Screenshots required for every device size tier
