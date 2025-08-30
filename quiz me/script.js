// DOM ELEMENTS
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-button");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");
const progressBar = document.getElementById("progress");



const quizQuestions = [
    {
        question: "What is the meaning of Dexterity?",
        answers: [
            { text: "Talent", correct: false },
            { text: "Tardy / Being late", correct: false },
            { text: "Skill", correct: true },
            { text: "Opportunity", correct: false },
        ],
    },
    {
        question: "What is the meaning of Exuberant?",
        answers: [
            { text: "Health", correct: false },
            { text: "Wealth", correct: false },
            { text: "Happiness", correct: true },
            { text: "Friendship", correct: false },
        ],
    },
    {
        question: "What is the meaning of Prospect?",
        answers: [
            { text: "Challenge", correct: false },
            { text: "Opportunity", correct: true },
            { text: "Success", correct: false },
            { text: "Failure", correct: false },
        ],
    },
    {
        question: "What is the meaning of Blueprint?",
        answers: [
            { text: "Project", correct: true },
            { text: "Task", correct: false },
            { text: "Goal", correct: false },
            { text: "Plan", correct: false },
        ],
    },
    {
        question: "What is the meaning of Erudition?",
        answers: [
            { text: "Skill", correct: false },
            { text: "Talent", correct: false },
            { text: "Ability", correct: false },
            { text: "Knowledge", correct: true },
        ],
    }
];

// QUIZ STATE VARS

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// EVENT LISTENERS

startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
    //reset vars
    currentQuestionIndex = 0;
    score = 0;
    scoreSpan.textContent = 0;

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion() {
    // reset state
    answersDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";
    questionText.textContent = currentQuestion.question;
    answersContainer.innerHTML = "";
    
    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-button");

        button.dataset.correct = answer.correct;
        button.addEventListener("click", selectAnswer);
        answersContainer.appendChild(button);
    });
}

    function selectAnswer(event) {
    // optimization check
    if (answersDisabled) return;

    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    Array.from(answersContainer.children).forEach(button => {  
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        if (currentQuestionIndex < quizQuestions.length - 1) {
            currentQuestionIndex++;
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const scorePercent = (score / quizQuestions.length) * 100;
    if (scorePercent === 100) {
        resultMessage.textContent = "Perfect Score! You're a vocabulary master!";
    } else if (scorePercent >= 80) {
        resultMessage.textContent = "Great job! You have a strong vocabulary!";
    } else if (scorePercent >= 50) {
        resultMessage.textContent = "Good effort! A bit more practice and you'll improve!";
    } else {
        resultMessage.textContent = "Keep trying! Practice makes perfect!";
    }
}

function restartQuiz() {
    resultScreen.classList.remove("active");
    startQuiz();
}   


startButton.addEventListener("click", startQuiz);
