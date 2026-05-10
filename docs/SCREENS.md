# Screen Inventory

36 screens total. Base design: iPhone 13/14 at 390×844px.

---

## Authentication & Onboarding (13 screens)

| ID | Screen | Notes |
|----|--------|-------|
| SCR-001 | Splash | Logo + loading, 1–2 seconds |
| SCR-002 | Landing | Hero + "Get Started" + "I already have an account" |
| SCR-003 | Login | Email, password, Google, Apple (iOS only) |
| SCR-004 | Signup | Appears **after first lesson complete** — not before |
| SCR-005 | Forgot Password | Email reset flow |
| SCR-006 | Onboarding: Path Selection | Itihaasa as hero card. Others shown as coming soon. |
| SCR-007 | Onboarding: Welcome | Dharmi intro animation. Auto-advance after 2s or manual tap. |
| SCR-008 | Onboarding: Discovery | "How did you hear about DharmaPath?" |
| SCR-009 | Onboarding: Motivation | "Why are you learning?" — 8 options |
| SCR-010 | Onboarding: Knowledge Level | 5-point scale |
| SCR-011 | Onboarding: Daily Goal | 5 / 10 / 15 / 20 min |
| SCR-012 | Onboarding: Loading | "Personalising your path..." — 3–4 seconds |
| SCR-013 | Onboarding: First Lesson Preview | Lesson card + "Start Lesson" CTA |

---

## Main App (7 screens)

| ID | Screen | Tab | Notes |
|----|--------|-----|-------|
| SCR-014 | Dashboard / Home | Learn 🏠 | Current lesson card, Sankalpa counter, Punya, quick stats |
| SCR-015 | Paths List | Paths 🗺️ | All paths — Itihaasa active, others locked |
| SCR-016 | Path Detail | — | Chapter list with lesson status (locked/available/completed) |
| SCR-017 | Progress | Progress 📊 | Sankalpa calendar heatmap, stats, achievements preview |
| SCR-018 | Achievements Gallery | — | 2-column grid, earned + locked |
| SCR-019 | Profile | Profile 👤 | Stats, learning settings, notifications, premium, logout |
| SCR-020 | Settings | — | Account, preferences, notifications, data & privacy |

---

## Lesson Player (5 screens)

| ID | Screen | Notes |
|----|--------|-------|
| SCR-021 | Lesson Intro | Dharmi introduces the lesson. Skip button top-right. |
| SCR-022 | Manhwa Reader | Vertical scroll. Panels loaded from Supabase Storage. "Tap to continue" appears at end. |
| SCR-023 | Exercise Player | Renders correct component by exercise type. Hint button shows Dharmi tooltip. |
| SCR-024 | Exercise Feedback | Correct: Dharmi happy + explanation + Punya. Incorrect: Dharmi encouraging + correct answer. |
| SCR-025 | Lesson Completion | Confetti, Dharmi celebrating, stats, achievements unlocked, next lesson CTA |

---

## Modals & Special Screens (8 screens)

| ID | Screen | Notes |
|----|--------|-------|
| SCR-026 | Premium Upsell | Triggered by tapping locked lesson. Free vs Premium comparison. |
| SCR-027 | Achievement Unlocked | Full-screen overlay, confetti, badge reveal animation |
| SCR-028 | Streak at Risk | Gentle Dharmi modal — "Your sankalpa is with you." |
| SCR-029 | Loading (generic) | Dharmi thinking animation |
| SCR-030 | Error Screen | Dharmi confused + retry + go back |
| SCR-031 | No Internet | Dharmi meditating + list of offline-cached lessons |
| SCR-032 | Empty State: No Progress | Dharmi welcoming + "Start a lesson" CTA |
| SCR-033 | Delete Account Confirmation | Warning list + red confirm button |

---

## Navigation

Bottom tab bar with 4 tabs:

```
🏠 Learn  |  🗺️ Paths  |  📊 Progress  |  👤 Profile
```

Tab bar height: 60px. Active tab: saffron (`#E8520A`). Inactive: grey.
