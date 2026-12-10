# Pratique de français

159-question French writing practice with English word translations (hover or tap), hints, and explanations. Questions 31–159 are adapted from the Canada School of Public Service’s *Préparation à l’évaluation du français langue seconde – Expression écrite 1 et 2* (C258, 2014).

Prompt translations are always available. Answer-choice translations unlock after you click **Vérifier**.

Hover over or tap translated French text to hear it while viewing the English translation. If your browser blocks audio on the first hover, tap or click a word to enable it. With the keyboard, focus the text and press **Enter** or **Space**.

Tap the speaker at the end of the question to hear the passage and question in your browser’s default French voice, with each blank read as “blanc.” Tap it again to stop.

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

