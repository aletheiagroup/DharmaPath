# Gamification System

---

## Punya Points (XP equivalent)

| Action | Punya |
|--------|-------|
| Correct answer, first attempt | +10 |
| Correct answer, after hint | +5 |
| Correct answer, second attempt | +7 |
| Lesson completed | +20 bonus |
| Day 7 milestone | +100 bonus |
| Day 21 milestone | +500 bonus |
| Day 40 milestone | +1,000 bonus |
| Day 108 milestone | +5,000 bonus |

---

## Sankalpa (daily practice streak)

Framed as a sacred vow, not a streak to protect. Counter language: **"You have honoured your Sankalpa for 14 days"** — never "14-day streak".

**Rules:**
- Increments when user completes at least one lesson per day
- Sacred milestones: **21, 40, and 108 days** — not 10, 30, 100
- **Vishrama:** up to 2 rest days per calendar month without breaking the Sankalpa
- Resets to 0 if user misses a day and has no Vishrama remaining

**Milestone celebrations:**

| Days | Dharmi response | Bonus |
|------|----------------|-------|
| 7 | "Seven days. You have kept your word to yourself." | +100 Punya + "Week Warrior" badge |
| 21 | "Twenty-one days. This is what the tradition calls a vrata." | +500 Punya + "Vrata Keeper" badge |
| 40 | "Forty days — the Mandala. A full cycle of practice." | +1,000 Punya + deep content unlocks |
| 108 | "One hundred and eight. The sacred number." | +5,000 Punya + Yatra pool entry (future) |

---

## Vishrama (rest days)

- Maximum **2 per calendar month**
- Resets on the 1st of each month
- Endpoint: `POST /sankalpa/vishrama`
- Returns `VISHRAMA_LIMIT_REACHED` error if both are used
- Dharmi says: *"Rest is also part of the practice."*

---

## Achievements

25 total achievements. Stored in the `achievements` table (future migration). Examples:

| ID | Name | Trigger |
|----|------|---------|
| `first_steps` | First Steps | Complete first lesson |
| `week_warrior` | Week Warrior | 7-day Sankalpa |
| `truth_seeker` | Truth Seeker | Complete all true/false in a chapter |
| `vrata_keeper` | Vrata Keeper | 21-day Sankalpa |
| `mandala` | Mandala | 40-day Sankalpa |
| `sacred_108` | The Sacred Number | 108-day Sankalpa |
| `path_complete` | Path Complete | Finish all 42 Itihaasa lessons |

Achievement unlock shows a full-screen modal with confetti animation and badge reveal.
