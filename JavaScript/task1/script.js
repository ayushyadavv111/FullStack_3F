var questions = [
  {
    question: "1. What does JS stand for?",
    options: [
      "Java Style",
      "JavaScript",
      "Just Script",
      "Java System"
    ],
    answer: 1,
    explanation: "JS stands for JavaScript."
  },
  {
    question: "2. Which tag is used for JavaScript?",
    options: [
      "<css>",
      "<js>",
      "<script>",
      "<javascript>"
    ],
    answer: 2,
    explanation: "The script tag is used to write or connect JavaScript."
  },
  {
    question: "3. Which keyword declares a variable?",
    options: [
      "var",
      "style",
      "html",
      "body"
    ],
    answer: 0,
    explanation: "The var keyword can be used to declare a variable."
  },
  {
    question: "4. Which symbol is used for comments?",
    options: [
      "<!-- -->",
      "//",
      "**",
      "##"
    ],
    answer: 1,
    explanation: "Double slashes are used for single-line JavaScript comments."
  },
  {
    question: "5. Which method shows a message?",
    options: [
      "alert()",
      "printPage()",
      "message()",
      "showText()"
    ],
    answer: 0,
    explanation: "The alert() method displays a message box."
  }
];

var current = 0;
var score = 0;
var time = 30;
var timer;
var answered = false;
var wrongAnswers = [];

function showQuestion() {
  clearInterval(timer);

  time = 30;
  answered = false;

  document.getElementById("explanation").innerHTML = "";
  document.getElementById("result").innerHTML = "";
  document.getElementById("timer").innerHTML = "Time: " + time;
  document.getElementById("progress").innerHTML =
    "Question " + (current + 1) + "/" + questions.length;

  document.getElementById("bar").style.width =
    (current / questions.length * 100) + "%";

  document.getElementById("question").innerHTML =
    questions[current].question;

  document.getElementById("score").innerHTML =
    "Score: " + score;

  var box = document.getElementById("options");
  box.innerHTML = "";

  for (var i = 0; i < questions[current].options.length; i++) {
    var button = document.createElement("button");

    button.innerHTML = questions[current].options[i];
    button.className = "option";

    button.onclick = function () {
      checkAnswer(this);
    };

    box.appendChild(button);
  }

  document.getElementById("next").disabled = false;

  timer = setInterval(function () {
    time--;

    document.getElementById("timer").innerHTML =
      "Time: " + time;

    if (time <= 0) {
      clearInterval(timer);
      checkAnswer(null);
    }
  }, 1000);
}

function checkAnswer(button) {
  if (answered) {
    return;
  }

  answered = true;
  clearInterval(timer);

  var buttons = document.getElementsByClassName("option");
  var correct = questions[current].answer;
  var selected = -1;

  if (button != null) {
    for (var i = 0; i < buttons.length; i++) {
      if (buttons[i] == button) {
        selected = i;
      }
    }
  }

  buttons[correct].classList.add("correct");

  if (selected == correct) {
    score++;
  } else {
    if (selected != -1) {
      button.classList.add("wrong");
    }

    wrongAnswers.push(current);
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].disabled = true;
  }

  document.getElementById("score").innerHTML =
    "Score: " + score;

  document.getElementById("explanation").innerHTML =
    "Explanation: " + questions[current].explanation;

  document.getElementById("bar").style.width =
    ((current + 1) / questions.length * 100) + "%";
}

function nextQuestion() {
  if (!answered) {
    return;
  }

  current++;

  if (current < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  clearInterval(timer);

  document.getElementById("question").innerHTML = "Quiz Completed!";
  document.getElementById("options").innerHTML = "";
  document.getElementById("progress").innerHTML = "Finished";
  document.getElementById("timer").innerHTML = "";
  document.getElementById("explanation").innerHTML = "";
  document.getElementById("bar").style.width = "100%";

  document.getElementById("score").innerHTML =
    "Final Score: " + score + "/" + questions.length;

  var rating = "";

  if (score == questions.length) {
    rating = "Excellent! Perfect Score!";
  } else if (score >= 3) {
    rating = "Good Job! Keep Learning!";
  } else {
    rating = "Keep Practicing! You Can Do It!";
  }

  document.getElementById("result").innerHTML = rating;

  document.getElementById("next").style.display = "none";

  var review = document.createElement("button");
  review.innerHTML = "Review Wrong Answers";
  review.onclick = reviewAnswers;

  document.getElementById("result").appendChild(
    document.createElement("br")
  );

  document.getElementById("result").appendChild(review);
}

function reviewAnswers() {
  var text = "";

  if (wrongAnswers.length == 0) {
    text = "Excellent! No wrong answers.";
  } else {
    for (var i = 0; i < wrongAnswers.length; i++) {
      var q = questions[wrongAnswers[i]];

      text += "<p><b>" + q.question + "</b><br>";
      text += "Correct Answer: " + q.options[q.answer] + "<br>";
      text += q.explanation + "</p>";
    }
  }

  document.getElementById("result").innerHTML = text;
}

function restartQuiz() {
  clearInterval(timer);

  current = 0;
  score = 0;
  time = 30;
  wrongAnswers = [];

  document.getElementById("next").style.display = "inline-block";

  showQuestion();
}

showQuestion();
