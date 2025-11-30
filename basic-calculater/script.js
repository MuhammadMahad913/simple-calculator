const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

function append(value) {
  if (display.innerText === "0") display.innerText = "";
  display.innerText += value;
}

function clearDisplay() {
  display.innerText = "0";
}

function calculate() {
  try {
    display.innerText = eval(display.innerText);
  } catch {
    display.innerText = "Error";
  }
}
buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.classList.contains("clear")) return clearDisplay();
    if (btn.classList.contains("equals")) return calculate();
    const val = btn.getAttribute("data-val");
    if (val) append(val);
  });
});
document.addEventListener("keydown", (e) => {
  if (/^[0-9.+\-*/%]$/.test(e.key)) {
    append(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Escape") {
    clearDisplay();
  }
});
