let questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlinks and Text Markup Language",
      "Home Tool Markup Language"
    ],
    answer: 0
  },
  {
    question: "Which language is used for styling web pages?",
    options: ["HTML", "JQuery", "CSS", "XML"],
    answer: 2
  },
  {
    question: "Which is a programming language?",
    options: ["HTML", "CSS", "JavaScript", "HTTP"],
    answer: 2
  }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  document.getElementById("question").innerText =
    questions[currentQuestion].question;

  document.getElementById("opt0").innerText =
    questions[currentQuestion].options[0];
  document.getElementById("opt1").innerText =
    questions[currentQuestion].options[1];
  document.getElementById("opt2").innerText =
    questions[currentQuestion].options[2];
  document.getElementById("opt3").innerText =
    questions[currentQuestion].options[3];
}

function checkAnswer(selected) {
  if (selected === questions[currentQuestion].answer) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    document.querySelector(".quiz-container").innerHTML =
      "<h2>Quiz Completed</h2>" +
      "<p>Your Score: " + score + " / " + questions.length + "</p>";
  }
}

loadQuestion();
