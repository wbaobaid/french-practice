# Pratique de français

30-question French writing practice with English word translations (hover or tap), hints, and explanations.

Prompt translations are available in the default text view. Answer-choice translations unlock after you click **Vérifier**.

Before answering, tap the speaker at the end of the question to hear the passage and question, with each blank read as “blanc.” Use **Mot par mot** to tap or keyboard-select individual words; turn it off to return to prompt translations. The app prefers an enhanced French voice when the browser lists one. Use **Voix** to choose a different voice when your device offers more than one.

Open the [live app](https://wbaobaid.github.io/french-practice/) on your phone and use **Add to Home Screen**.

Progress is saved automatically in the current browser. Open the app the same way each time to resume. There is no account or cross-device sync. Clearing site data removes progress.

## Add questions

- Edit [`writing-questions.js`](writing-questions.js) for writing practice. Copy an existing question object into the list and edit its fields.
- Edit [`reading-questions.js`](reading-questions.js) for reading practice. Use the same fields and add `passage` (the French text) above `prompt` (the comprehension question). Use `\n\n` for paragraph breaks. The **Écriture / Lecture** selector appears once the reading list has a question. Each practice type saves progress separately.

| Field | What to enter |
| --- | --- |
| `prompt` | The French question. For a writing gap, use `____________`. |
| `choices` | A list of objects with `text` (French), optional `english` (hover/tap translation), and `correct` (`true` or `false`). Mark at least one correct. If several are marked correct, any one of them is accepted. |
| `hint` | Optional English clue shown before checking the answer. |
| `explanation` | Optional English explanation shown after checking the answer and in the review. |
| `promptGlosses`, `passageGlosses` | Optional hover/tap translations, in the format `French text~English translation\|next French text~next translation`. Use exact French spelling and accents, with entries in the same order as the prompt or passage. |
| `speechReplacements` | Optional map of exact prompt text to alternate pronunciations. Use an empty string for notes that should not be read aloud. |

Commit the edited dataset to `main` on GitHub. GitHub Pages publishes the update; no quiz code needs to change.

