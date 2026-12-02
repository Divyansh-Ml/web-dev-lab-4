# Web Dev I — Lab Assignment 4: Prompt Quizzer (A Quiz Game)

**Live Demo (GitHub Pages):** [https://divyansh-ml.github.io/web-dev-lab-4/](https://divyansh-ml.github.io/web-dev-lab-4/)

## Description
**Prompt Quizzer** is a lightweight JavaScript quiz game built for **Web Dev I Lab Assignment 4**. The core logic in [`quiz.js`](./quiz.js) runs purely using `prompt()` and `alert()` dialogs without requiring HTML/DOM manipulation, and [`index.html`](./index.html) provides a minimal launcher page so the quiz also runs live on GitHub Pages.

### Key Features
- Stores questions and expected answers in `const quizQuestions` (an array of `{ question, answer }` objects).
- Tracks player progress inside `runQuiz()` with `let score = 0`.
- Safely handles `null` when the user clicks **Cancel** in `prompt()`.
- Normalizes both user input and expected answers with `.toLowerCase().trim()` for case-insensitive, whitespace-tolerant matching.
- Displays immediate per-question feedback and a final score summary via `alert()`.

---

## How to Run

### Option 1: Live on GitHub Pages
Open [https://divyansh-ml.github.io/web-dev-lab-4/](https://divyansh-ml.github.io/web-dev-lab-4/) in your browser. The quiz starts automatically via `quiz.js`, and you can click **Start / Play Quiz Again** to replay.

### Option 2: Directly in the Browser Console
1. Open any browser tab (for example, `about:blank`).
2. Open Developer Tools (`F12`, or `Ctrl + Shift + I` on Windows/Linux, `Cmd + Option + I` on macOS) and switch to the **Console** tab.
3. Copy the entire contents of [`quiz.js`](./quiz.js), paste it into the console, and press **Enter**.
4. Answer each question in the pop-up `prompt()` dialog (click **OK** to submit or **Cancel** to skip).
5. View your immediate feedback and final score in the `alert()` dialogs (type `runQuiz()` in the console to replay).

---

## Note on Testing
- **Case & Whitespace Normalization:** Verified with mixed-case and padded inputs (e.g., `"  hypertext markup language  "` and `" CONST "`), which match and increment `score`.
- **Null / Cancel Handling:** Clicking **Cancel** (`prompt()` returning `null`) safely evaluates to `""` without throwing a `TypeError`, displays `"Wrong! The correct answer is: ..."`, and continues to the next question.
- **Wrong Answer & Final Score:** Incorrect responses leave `score` unchanged, and the final dialog reports `Quiz Over! Your final score is <score> out of 6`.
