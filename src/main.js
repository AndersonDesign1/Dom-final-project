// Quiz Data
const questions = [
  {
    question: "Which keyword is used to declare a variable in modern JavaScript?",
    options: ["var", "let", "const", "all of the above"],
    answer: "let"
  },
  {
    question: "What does DOM stand for?",
    options: ["Document Object Model", "Data Object Model", "Document Orientation Model", "None of the above"],
    answer: "Document Object Model"
  },
  {
    question: "Which method is used to add an event listener in JavaScript?",
    options: ["addEventListener", "attachEvent", "onClick()", "None of the above"],
    answer: "addEventListener"
  },
  {
    question: "Who create Javascript?",
    options: ["Paul Graham", "Da Vinci", "Neil Armstrong", "Brendan Eich"],
    answer: "Brendan Eich"
  }
];

// Keeping track of progress

let currentIndex = 0;
let score = 0;

// Getting Elements from HTML

const questionEl = document.querySelector("#question");
const optionsEl = document.querySelector("#options");
const progressEl = document.querySelector("#progress");
const progressBarEl = document.querySelector("#progress-bar");
const restartBtn = document.querySelector("#restart");

// loading the first question

function loadQuestion() {
  const current = questions[currentIndex];
  questionEl.textContent = current.question;
  optionsEl.innerHTML = "";
  current.options.forEach(option => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.className = "w-full bg-gray-200 hover:bg-gray-300 py-2 rounded-lg";
    btn.addEventListener("click", () => checkAnswer(option));
    optionsEl.appendChild(btn);
  });

  // Checking the question Length

  progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
  progressBarEl.style.width = `${((currentIndex + 1) / questions.length) * 100}%`;
};

// Checking the answer

function checkAnswer(selected) {
  if (selected === questions[currentIndex].answer) {
    score++;
  }
  currentIndex++;
  if (currentIndex < questions.length) {
    loadQuestion();
  } else {
    showResults();
  }
};

// Showing results

function showResults() {
  questionEl.textContent = `Quiz Completed! 🥳 You scored ${score} out of ${questions.length}`;
  optionsEl.innerHTML = "";
  progressEl.textContent = "";
  progressBarEl.style.width = "100%";
  restartBtn.classList.remove("hidden");
};

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  restartBtn.classList.add("hidden");
  loadQuestion();
});

loadQuestion();
