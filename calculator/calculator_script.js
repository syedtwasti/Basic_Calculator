let display = document.getElementById("display");
let memory = 0;

//append clicked value to display
function appendValue(value) {
  display.value += value;
}

//clear  the display
function clearDisplay() {
  display.value = "";
}

//calculate result with validation
function calculate() {
  try {
    if (display.value.trim() === "") return;
    display.value = eval(display.value);
  } catch (error) {
    display.value = "Error";
  }
}

//memory Functions
function memorySave() {
  if (display.value.trim() !== "") {
    memory = parseFloat(display.value);
    alert("Value saved to memory: " + memory);
  }
}

function memoryRecall() {
  display.value += memory;
}

function memoryClear() {
  memory = 0;
  alert("Memory cleared!");
}

// Bonus Feature — Theme Toggle
function toggleTheme() {
  document.body.classList.toggle("dark");
}