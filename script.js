// ==========================
// Elements
// ==========================

const startScreen = document.getElementById("start-screen");
const gameContainer = document.getElementById("game-container");
const gameOverScreen = document.getElementById("game-over");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");

const gameArea = document.getElementById("game-area");

const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("high-score");
const timerText = document.getElementById("timer");
const livesText = document.getElementById("lives");
const finalScoreText = document.getElementById("final-score");

// ==========================
// Variables
// ==========================

let score = 0;
let timer = 60;
let lives = 3;

let balloonInterval;
let timerInterval;

const balloonColors = [
    "red",
    "blue",
    "green",
    "yellow",
    "purple",
    "orange"
];

let highScore = localStorage.getItem("balloonHighScore") || 0;
highScoreText.textContent = highScore;

// ==========================
// Events
// ==========================

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", restartGame);

// ==========================
// Functions
// ==========================

function startGame() {

    score = 0;
    timer = 60;
    lives = 3;

    scoreText.textContent = score;
    timerText.textContent = timer;
    livesText.textContent = "❤️❤️❤️";

    startScreen.classList.add("hidden");
    gameOverScreen.classList.add("hidden");
    gameContainer.classList.remove("hidden");

    gameArea.innerHTML = `
        <div class="cloud cloud1"></div>
        <div class="cloud cloud2"></div>
        <div class="cloud cloud3"></div>
        <div class="grass"></div>
    `;

    clearInterval(balloonInterval);
    clearInterval(timerInterval);

    balloonInterval = setInterval(createBalloon, 800);
    timerInterval = setInterval(updateTimer, 1000);

}

function restartGame() {

    clearInterval(balloonInterval);
    clearInterval(timerInterval);

    startGame();

}

function updateTimer() {

    timer--;

    timerText.textContent = timer;

    if (timer <= 0) {

        endGame();

    }

}

function endGame() {

    clearInterval(balloonInterval);
    clearInterval(timerInterval);

    finalScoreText.textContent = score;

    gameContainer.classList.add("hidden");

    gameOverScreen.classList.remove("hidden");

    if (score > highScore) {

        highScore = score;

        localStorage.setItem("balloonHighScore", highScore);

        highScoreText.textContent = highScore;

    }

}

function createBalloon() {

    const balloon = document.createElement("div");

    balloon.classList.add("balloon");

    // Random Color

    const color = balloonColors[Math.floor(Math.random() * balloonColors.length)];

    balloon.classList.add(color);

    // Random Position

    balloon.style.left = Math.random() * (gameArea.clientWidth - 80) + "px";

    balloon.style.bottom = "-120px";

    // Random Speed

    balloon.style.animationDuration = (4 + Math.random() * 3) + "s";

    // Balloon Click

    balloon.addEventListener("click", () => {

        score++;

        scoreText.textContent = score;

        balloon.classList.add("pop");

        setTimeout(() => {

            balloon.remove();

        }, 200);

    });

    gameArea.appendChild(balloon);

    // Remove Balloon after animation

    setTimeout(() => {

        if (balloon.parentNode) {

            balloon.remove();

        }

    }, 7000);

}