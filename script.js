let count = 0;
let goal = 0;

const countEl = document.getElementById('count');
const goalDisplay = document.getElementById('goalDisplay');

function increment() {
  count++;
  updateDisplay();
}

function resetCounter() {
  count = 0;
  updateDisplay();
}

function setGoal(value) {
  goal = parseInt(value) || 0;
  updateDisplay();
}

function updateDisplay() {
  countEl.textContent = count;

  if (goal > 0) {
    let remaining = goal - count;
    if (remaining > 0) {
      goalDisplay.textContent = `${remaining} left to reach your goal of ${goal}`;
    } else {
      goalDisplay.textContent = `🎉 Goal of ${goal} reached!`;
    }
  } else {
    goalDisplay.textContent = '';
  }
}
