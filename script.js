const questions = [
  {
    question: "What does HTML stand for?",
    options: ["Hyper Text Markup Language", "High Text Machine Language", "Hyperlinks Text Mark Language"],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "CSS", "JavaScript"],
    answer: 1
  },
  {
    question: "What does CSS stand for?",
    options: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System"],
    answer: 1
  },
  {
    question: "Which is a valid JavaScript data type?",
    options: ["String", "Boolean", "All of the above"],
    answer: 2
  },
  {
    question: "What is the correct way to declare a JavaScript variable?",
    options: ["var myVar;", "variable myVar;", "v myVar;"],
    answer: 0
  },
  {
    question: "Which HTML element is used for the largest heading?",
    options: ["<h6>", "<h1>", "<heading>"],
    answer: 1
  },
  {
    question: "What is the purpose of the <meta> tag in HTML?",
    options: ["Define metadata about the HTML document", "Create page layout", "Add JavaScript functionality"],
    answer: 0
  },
  {
    question: "Which CSS property is used to change text color?",
    options: ["font-color", "text-color", "color"],
    answer: 2
  },
  {
    question: "What does the DOM stand for?",
    options: ["Document Object Module", "Document Object Model", "Data Object Management"],
    answer: 1
  },
  {
    question: "Which method is used to add an element to the end of an array in JavaScript?",
    options: ["push()", "add()", "append()"],
    answer: 0
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = null;
let answered = false;

const homeScreen = document.getElementById("homeScreen");
const quizScreen = document.getElementById("quizScreen");
const resultsScreen = document.getElementById("resultsScreen");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");
const submitBtn = document.getElementById("submitBtn");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const homeBtn = document.getElementById("homeBtn");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const totalQuestionsEl = document.getElementById("totalQuestions");

totalQuestionsEl.textContent = questions.length;

function showScreen(screen) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  screen.classList.add("active");
}

function loadQuestion() {
  optionsEl.innerHTML = "";
  selectedAnswer = null;
  answered = false;
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  progressText.textContent = `${currentQuestion + 1}/${questions.length}`;
  const progressPercent = ((currentQuestion) / questions.length) * 100;
  progressFill.style.width = progressPercent + "%";
  submitBtn.style.display = "block";
  nextBtn.style.display = "none";
  submitBtn.disabled = false;
  submitBtn.textContent = "Submit Answer";

  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.textContent = option;
    btn.className = "option-btn";
    btn.onclick = () => selectAnswer(index);
    optionsEl.appendChild(btn);
  });
}

function selectAnswer(selected) {
  if (answered) return;
  selectedAnswer = selected;
  const buttons = optionsEl.querySelectorAll(".option-btn");
  buttons.forEach((b, index) => {
    b.classList.remove("selected");
    if (index === selected) {
      b.classList.add("selected");
    }
  });
}

function submitAnswer() {
  if (selectedAnswer === null) {
    alert("Please select an answer");
    return;
  }
  answered = true;
  const correct = selectedAnswer === questions[currentQuestion].answer;
  if (correct) {
    score++;
  }
  const buttons = optionsEl.querySelectorAll(".option-btn");
  buttons.forEach((btn, index) => {
    btn.disabled = true;
    btn.classList.remove("selected");
    if (index === questions[currentQuestion].answer) {
      btn.classList.add("correct");
    } else if (index === selectedAnswer && !correct) {
      btn.classList.add("incorrect");
    }
  });
  submitBtn.style.display = "none";
  nextBtn.style.display = "block";
  nextBtn.textContent = currentQuestion === questions.length - 1 ? "See Results" : "Next Question";
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  const percentage = Math.round((score / questions.length) * 100);
  const scoreText = document.getElementById("scoreText");
  const scorePercentage = document.getElementById("scorePercentage");
  const performanceText = document.getElementById("performanceText");
  
  scorePercentage.textContent = percentage + "%";
  scoreText.textContent = `Your Score: ${score}/${questions.length}`;
  
  if (percentage === 100) {
    performanceText.textContent = "Perfect Score! Outstanding performance!";
    performanceText.style.color = "#27ae60";
  } else if (percentage >= 80) {
    performanceText.textContent = "Excellent! Great job!";
    performanceText.style.color = "#27ae60";
  } else if (percentage >= 60) {
    performanceText.textContent = "Good effort! Room for improvement.";
    performanceText.style.color = "#f39c12";
  } else {
    performanceText.textContent = "Keep practicing to improve your score.";
    performanceText.style.color = "#e74c3c";
  }
  
  showScreen(resultsScreen);
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;
  answered = false;
  showScreen(quizScreen);
  loadQuestion();
}

function restartQuiz() {
  startQuiz();
}

function goHome() {
  currentQuestion = 0;
  score = 0;
  selectedAnswer = null;
  answered = false;
  showScreen(homeScreen);
}

startBtn.onclick = startQuiz;
restartBtn.onclick = restartQuiz;
homeBtn.onclick = goHome;
submitBtn.onclick = submitAnswer;
nextBtn.onclick = nextQuestion;
