// Web Dev I — Lab Assignment 4: Prompt Quizzer – A Quiz Game
// Runs directly in the browser console using prompt() and alert() (no HTML/DOM required).

// Array of quiz question objects, each holding a prompt and expected answer
const quizQuestions = [
  {
    question: "What does HTML stand for?",
    answer: "HyperText Markup Language"
  },
  {
    question: "Which CSS property is used to change the text color of an element?",
    answer: "color"
  },
  {
    question: "Which JavaScript keyword declares a block-scoped constant variable?",
    answer: "const"
  },
  {
    question: "What does CSS stand for?",
    answer: "Cascading Style Sheets"
  },
  {
    question: "Which operator checks both value and data type equality in JavaScript?",
    answer: "==="
  },
  {
    question: "Which string method removes whitespace from both ends of a string in JavaScript?",
    answer: "trim"
  }
];

/**
 * Runs the console quiz game, tracks the score, and alerts final results.
 */
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    const userInput = prompt(quizQuestions[i].question);

    // Safely handle Cancel (null) before normalizing both strings
    const normalizedInput = userInput === null ? "" : userInput.toLowerCase().trim();
    const normalizedAnswer = quizQuestions[i].answer.toLowerCase().trim();

    if (normalizedInput === normalizedAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}`);
}

// Start the quiz immediately when executed in the browser console
runQuiz();
