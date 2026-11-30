const startButton = document.querySelector("#start-button");
const scoreDisplay = document.querySelector("#score");
const timerDisplay = document.querySelector("#timer");
const finalMessage = document.querySelector("#final-message");
const holes = Array.from(document.querySelectorAll(".hole"));

const gameLength = 30;
const faceDuration = 750;
let score = 0;
let timeLeft = gameLength;
let isPlaying = false;
let activeHole = null;
let timerId = null;
let faceTimeoutId = null;

function showNextFace() {
  if (!isPlaying) return;

  const choices = holes.filter((hole) => hole !== activeHole);
  activeHole = choices[Math.floor(Math.random() * choices.length)];
  activeHole.classList.add("is-active");

  faceTimeoutId = window.setTimeout(() => {
    activeHole.classList.remove("is-active");
    activeHole = null;
    faceTimeoutId = window.setTimeout(showNextFace, 180);
  }, faceDuration);
}

function endGame() {
  isPlaying = false;
  window.clearInterval(timerId);
  window.clearTimeout(faceTimeoutId);

  if (activeHole) {
    activeHole.classList.remove("is-active");
    activeHole = null;
  }

  holes.forEach((hole) => {
    hole.disabled = true;
  });
  startButton.textContent = "Jugar de nuevo";
  finalMessage.textContent = `¡Se acabó el tiempo! Hiciste ${score} puntos.`;
}

function startGame() {
  window.clearInterval(timerId);
  window.clearTimeout(faceTimeoutId);
  if (activeHole) activeHole.classList.remove("is-active");

  score = 0;
  timeLeft = gameLength;
  isPlaying = true;
  activeHole = null;
  scoreDisplay.textContent = score;
  timerDisplay.textContent = timeLeft;
  finalMessage.textContent = "";
  startButton.textContent = "¡A jugar!";
  holes.forEach((hole) => {
    hole.disabled = false;
  });

  showNextFace();
  timerId = window.setInterval(() => {
    timeLeft -= 1;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) endGame();
  }, 1000);
}

holes.forEach((hole) => {
  hole.addEventListener("click", () => {
    if (!isPlaying || hole !== activeHole) return;

    score += 1;
    scoreDisplay.textContent = score;
    hole.classList.remove("is-active");
    activeHole = null;
    window.clearTimeout(faceTimeoutId);
    faceTimeoutId = window.setTimeout(showNextFace, 180);
  });
});

startButton.addEventListener("click", startGame);
