# Critical Product Decisions

Read this before building anything. These are non-negotiable — do not change without explicit sign-off from Vishwajeet Patil.

---

## 1. Sign-up happens after the first lesson

Users complete path selection, the Dharmi welcome, and one micro-lesson **before** the sign-up screen appears. Onboarding stores selections in local state and sends them with registration.

**Do not move sign-up earlier in the flow.**

---

## 2. No LLM integration in V1

All Dharmi responses are predetermined strings. No Claude API, no OpenAI, nothing. Do not add any LLM call without founder sign-off.

---

## 3. Maximum one push notification per day per user

Enforced server-side in the notification scheduler. No exceptions. Notification copy uses Dharmi's voice — never generic system language.

---

## 4. Sankalpa milestones are 21, 40, and 108 days

Not 10, 30, 100. Sacred numbers with specific meaning. Milestone celebrations, Punya bonuses, and achievement triggers are all built around these exact numbers.

---

## 5. Never interrupt a lesson in progress with a paywall

The paywall appears when a user taps a locked lesson from the path detail screen. Never mid-lesson.

---

## 6. Dharmi never appears inside manhwa panels

Dharmi lives in the app layer only — lesson intro, exercise feedback, notifications, Sankalpa system. He is never drawn inside the manhwa art. Manhwa panels contain only canonical story characters.

---

## 7. Vishrama limit is 2 per calendar month

Enforced in `/sankalpa/vishrama`. Returns `VISHRAMA_LIMIT_REACHED` if exceeded. Resets on the first of each month.

---

## 8. Free tier is genuinely valuable

The complete Itihaasa path (7 chapters, 42 lessons) is free. Premium unlocks additional paths. No paywalls inside free path content.

---

## 9. Offline first

Lessons must work without internet. Cache lesson content locally using Expo SQLite. Sync progress to server when connection returns.

---

## 10. Target user is diaspora 22–35

Not children, not teenagers. Content register, UI density, and Dharmi's personality are all calibrated for adults. Do not simplify for a younger audience.
