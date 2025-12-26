const box = document.getElementById("box");
const result = document.getElementById("result");
const timerDisplay = document.getElementById("timer");

let startTime;
let waiting = true;
let timerInterval;

function startTimer() {
  startTime = Date.now();
  timerInterval = setInterval(() => {
    timerDisplay.textContent = `Timer: ${Date.now() - startTime} ms`;
  }, 10);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function startGame() {
  waiting = true;
  result.textContent = "Vänta..."
  timerDisplay.textContent = "Timer: 0 ms";
  stopTimer(); // ensure no old timer is running

  box.classList.remove("ready");
  box.textContent = "Vänta...";

  const delay = Math.random() * 3000 + 1000; // 1–4 sec
  setTimeout(() => {
    box.classList.add("ready");
    box.textContent = "Klicka!";
    startTimer();
    waiting = false;
  }, delay);
}

box.addEventListener("click", () => {
  if (waiting) {
    result.textContent = "För tidigt! 😆";
    stopTimer();
    return;
  }

  const reaction = Date.now() - startTime;
  stopTimer();
  result.textContent = `Din reaktionstid: ${reaction} ms 👏`;
  startGame(); // reset + start new round
});

startGame();
