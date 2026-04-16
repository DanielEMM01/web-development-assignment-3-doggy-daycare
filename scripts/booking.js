let dailyRate = 35;
let dayCounter = 0;

const costOutput = document.getElementById("calculated-cost");
const clearButton = document.getElementById("clear-button");
const fullButton = document.getElementById("full");
const halfButton = document.getElementById("half");

const monday = document.getElementById("monday");
const tuesday = document.getElementById("tuesday");
const wednesday = document.getElementById("wednesday");
const thursday = document.getElementById("thursday");
const friday = document.getElementById("friday");

const days = [monday, tuesday, wednesday, thursday, friday];

function calculateTotal() {
  costOutput.innerHTML = dayCounter * dailyRate;
}

function selectDay(day) {
  if (!day.classList.contains("clicked")) {
    day.classList.add("clicked");
    dayCounter++;
    calculateTotal();
  }
}

function clearDays() {
  for (let i = 0; i < days.length; i++) {
    days[i].classList.remove("clicked");
  }

  dayCounter = 0;
  calculateTotal();
}

function setHalfDayRate() {
  dailyRate = 20;
  halfButton.classList.add("clicked");
  fullButton.classList.remove("clicked");
  calculateTotal();
}

function setFullDayRate() {
  dailyRate = 35;
  fullButton.classList.add("clicked");
  halfButton.classList.remove("clicked");
  calculateTotal();
}

monday.addEventListener("click", function () {
  selectDay(monday);
});

tuesday.addEventListener("click", function () {
  selectDay(tuesday);
});

wednesday.addEventListener("click", function () {
  selectDay(wednesday);
});

thursday.addEventListener("click", function () {
  selectDay(thursday);
});

friday.addEventListener("click", function () {
  selectDay(friday);
});

clearButton.addEventListener("click", clearDays);
halfButton.addEventListener("click", setHalfDayRate);
fullButton.addEventListener("click", setFullDayRate);

calculateTotal();
