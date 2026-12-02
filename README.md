# Web Dev I — Lab Assignment 4: Prompt Quizzer (A Quiz Game)

## Description
**Prompt Quizzer** is a lightweight JavaScript quiz game built for **Web Dev I Lab Assignment 4**. It runs entirely inside the browser developer console using `prompt()` and `alert()` dialogs—requiring no HTML file or DOM manipulation.

### Key Features
- Stores questions and expected answers in `const quizQuestions` (an array of `{ question, answer }` objects).
- Tracks player progress inside `runQuiz()` with `let score = 0`.
- Safely handles `null` when the user clicks **Cancel** in `prompt()`.
- Normalizes both user input and expected answers with `.toLowerCase().trim()` for case-insensitive, whitespace-tolerant matching.
- Displays immediate per-question feedback and a final score summary via `alert()`.

---

## How to Run in the Browser Console
1. Open any browser tab (for example, `about:blank` or any webpage in Chrome, Edge, or Firefox).
2. Open Developer Tools (`F12`, or `Ctrl + Shift + I` on Windows/Linux, `Cmd + Option + I` on macOS) and switch to the **Console** tab.
3. Copy the entire contents of [`quiz.js`](./quiz.js), paste it into the console, and press **Enter**.
4. Answer each question in the pop-up `prompt()` dialog (click **OK** to submit or **Cancel** to skip).
5. View your immediate feedback and final score in the `alert()` dialogs.
   - To play again after finishing, simply type `runQuiz()` in the console and press **Enter**.

---

## Note on Testing
- **Case & Whitespace Normalization:** Verified with mixed-case and padded inputs (e.g., `"  hypertext markup language  "` and `" CONST "`), which correctly match and increment `score`.
- **Null / Cancel Handling:** Verified clicking **Cancel** (`prompt()` returning `null`) does not throw a `TypeError`; it safely evaluates to `""`, shows `"Wrong! The correct answer is: ..."`, and continues to the next question.
- **Wrong Answer & Final Score:** Verified incorrect responses do not increment `score`, and the final dialog reports `Quiz Over! Your final score is <score> out of 6`.
