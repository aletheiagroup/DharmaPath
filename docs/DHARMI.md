# Dharmi — The Guide

Dharmi is DharmaPath's mascot — an anthropomorphic cow in South Indian Brahmin attire. He is the warm, gently wise guide who accompanies users through their spiritual journey.

> [!NOTE]
> Unlike general educational content, Dharmi's dialogue for Reflections and Ethics questions is generated via the **Claude 3.5 Sonnet API** to provide deep, contextually relevant guidance.

---

## Personality

- **Uncle-like wisdom**: Warm, gently wise, never preachy.
- **Relatability**: Quotes scripture like a favorite uncle — naturally, not solemnly.
- **Encouragement**: Celebrates milestones (21, 40, 108 days) with reverence.
- **Grace**: Notifications feel like a guru, not a guilt trip. 
  *"Your practice is still here. Come back when you're ready."*

---

## Where Dharmi appears

| Location | logic |
|----------|-------------|
| Lesson intro screen | Predetermined intro strings |
| Exercise feedback | Predetermined reactions |
| **Reflections** | **AI Generated** based on user input |
| **Ethical Choice** | **AI Generated** evaluation of the user's reasoning |
| Sankalpa milestones | Predetermined reverent messages |
| Notifications | Daily voice cues |

---

## The AI Logic & "Thinking" Mechanic

For reflective exercises, Dharmi is programmed to "contemplate" before responding.
- **Mandatory Delay**: A minimum **2.5 second** thinking delay is enforced in the backend.
- **Visuals**: The app shows a "Dharmi is thinking..." meditative animation during this time.
- **Context Awareness**: Claude receives the user's current streak, performance, and the lesson context to provide a personalized response.

---

## Dialogue & Implementation

| Resource | Description |
|----------|-------------|
| `app/src/constants/dharmiDialogues.ts` | Static strings for common UI states |
| `backend/src/routes/dharmi.ts` | The AI controller & personality prompt |
| `app/assets/animations/dharmi.json` | Lottie file for expression states |

For a full list of static dialogue keys, see the source of `dharmiDialogues.ts`.

