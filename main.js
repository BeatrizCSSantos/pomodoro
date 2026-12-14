const startButton = document.getElementById("start-timer");
const resetButton = document.getElementById("reset-timer");
const stopButton = document.getElementById("stop-timer");
const countdownDisplay = document.getElementById("countdown");

let timeLeft = 1500;
let interval;

const updateTimer = () => {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  countdownDisplay.innerHTML = `${minutes.toString().padStart(2, "0")}
    :
    ${seconds.toString().padStart(2, "0")}`;
};

const startTimer = () => {
  interval = setInterval(() => {
    timeLeft--;
    updateTimer();

    if (timeLeft === 0) {
      clearInterval(interval);
      alert("Time's up!");
      timeLeft = 1500;
      updateTimer();
    }
  }, 1000);
};

const pauseTimer = () => {
  clearInterval(interval);
};

const resetTimer = () => {
  clearInterval(interval);
  timeLeft = 1500;
  updateTimer();
};

startButton.addEventListener("click", startTimer);
stopButton.addEventListener("click", pauseTimer);
resetButton.addEventListener("click", resetTimer);
