let time1 = 300; // default 5 minutes
let time2 = 300;
let activePlayer = null;
let interval = null;

function updateDisplay() {
  document.getElementById("time1").textContent = formatTime(time1);
  document.getElementById("time2").textContent = formatTime(time2);
}

function formatTime(seconds) {
  let min = Math.floor(seconds / 60);
  let sec = seconds % 60;
  return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

function switchTurn(player) {
  clearInterval(interval);
  activePlayer = (player === "player1") ? "player2" : "player1";
  startTimer();
}

function startTimer() {
  interval = setInterval(() => {
    if (activePlayer === "player1") {
      if (time1 > 0) time1--;
      else {
		  clearInterval(interval);
		  alert("Player 2 won");
	  }
    } else if (activePlayer === "player2") {
      if (time2 > 0) time2--;
      else {
		  clearInterval(interval);
		  alert("Player 1 won");
	  }
    }
    updateDisplay();
  }, 1000);
}

function resetClock() {
  clearInterval(interval);
  time1 = 300;
  time2 = 300;
  activePlayer = null;
  updateDisplay();
}

function applyCustomTime() {
  const input = document.getElementById("setTime").value;
  const minutes = parseInt(input);

  if (isNaN(minutes) || minutes <= 0) {
    alert("Please enter a valid positive number of minutes.");
    return;
  }

  clearInterval(interval);
  time1 = minutes * 60;
  time2 = minutes * 60;
  activePlayer = null;
  updateDisplay();
}

updateDisplay();
