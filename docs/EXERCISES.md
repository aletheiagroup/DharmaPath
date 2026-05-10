# Exercise Types

7 exercise types. The `type` field in the `exercises` table determines which component renders and how `content_json` is structured.

To add a new type: see the "Adding a new exercise type" section at the bottom.

---

## 1. `multiple_choice`

Auto-graded. User selects one of four options.

```json
// content_json
{
  "question": "Who did Bhishma make his vow to?",
  "character_image": "bhishma.png",
  "options": ["King Shantanu", "Satyavati", "Devavrata", "Amba"]
}

// correct_answer_json
{ "answer": 0 }
```

---

## 2. `sequencing`

Auto-graded. User drags cards into the correct chronological order.

```json
// content_json
{
  "question": "Put these events in order",
  "items": [
    "Arjuna drops his bow",
    "Krishna drives the chariot to the centre",
    "Arjuna sees his teachers in the enemy ranks",
    "Arjuna asks Krishna to drive between the armies"
  ]
}

// correct_answer_json
{ "order": [3, 1, 2, 0] }
```

---

## 3. `matching`

Auto-graded. User pairs items from two columns.

```json
// content_json
{
  "question": "Match each warrior to their weapon",
  "left": ["Arjuna", "Bhishma", "Drona", "Karna"],
  "right": ["Gandiva", "Sharanga", "Brahmastra", "Vasavi Shakti"]
}

// correct_answer_json
{ "pairs": [[0,0], [1,1], [2,2], [3,3]] }
```

---

## 4. `fill_blank`

Auto-graded. User taps words from a word bank to fill a blank in a sentence.

```json
// content_json
{
  "sentence": "Kunti received a boon from the sage ___",
  "word_bank": ["Durvasa", "Vyasa", "Vishwamitra", "Valmiki", "Narada"]
}

// correct_answer_json
{ "answer": "Durvasa" }
```

---

## 5. `true_false`

Auto-graded. User taps TRUE or FALSE.

```json
// content_json
{
  "statement": "Karna was the eldest of the Pandavas by birth"
}

// correct_answer_json
{ "answer": true }
```

---

## 6. `ethical_question`

**Not auto-graded.** No right or wrong answer. User picks an option and Dharmi shows a predetermined commentary response. `correct_answer_json` is always null.

```json
// content_json
{
  "scenario": "Arjuna sees his guru Drona standing in the enemy army. He must fight to fulfil his dharma as a warrior, but attacking his teacher feels deeply wrong.",
  "question": "What would you do in Arjuna's position?",
  "options": [
    "Fight — dharma as a warrior comes first",
    "Refuse — no duty outweighs respect for a guru",
    "Ask for guidance before deciding"
  ],
  "dharmi_responses": [
    "The warrior's path is honourable. But notice — this is exactly the dilemma the Gita was born to answer.",
    "Respect for the guru is the foundation of learning. Your instinct speaks of devotion.",
    "Arjuna chose this too. And in that question, the Bhagavad Gita began."
  ]
}

// correct_answer_json — always null
null
```

---

## 7. `image_selection`

Auto-graded. User selects the correct image from a 2×2 grid.

```json
// content_json
{
  "question": "Which image shows the Kurukshetra battlefield?",
  "images": ["kurukshetra.png", "ayodhya.png", "dwaraka.png", "hastinapura.png"]
}

// correct_answer_json
{ "answer": 0 }
```

---

## Adding a new exercise type

1. Add the type string to the `exercises.type` check constraint in a new migration
2. Add the type to `ExerciseType` union in `shared/src/index.ts`
3. Create the component in `app/src/components/organisms/exercises/`
4. Add the case to the `ExercisePlayer` switch statement
5. Document `content_json` and `correct_answer_json` shapes in this file
