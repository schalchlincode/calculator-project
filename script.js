function multiply(num1, num2) {
  return num1 * num2;
}

function divide(num1, num2) {
  if (num2 === 0) {
    return "Error: Cannot divide by zero";
  }
  return num1 / num2;
}

function subtract(num1, num2) {
  return num1 - num2;
}

function add(num1, num2) {
  return num1 + num2;
}

const display = document.getElementById("calc-display");
const clearBtn = document.getElementById("clear");
const deleteBtn = document.getElementById("delete");
const digitButtons = document.querySelectorAll("[data-digit");

clearBtn.addEventListener("click", () => {
  display.textContent = "0";
});

deleteBtn.addEventListener("click", () => {
  display.textContent = display.textContent.slice(0, -1) || "0";
});

function appendDigit(digit) {
  if (display.textContent === "0") {
    display.textContent = digit;
  } else {
    display.textContent += digit;
  }
}

digitButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    appendDigit(btn.dataset.digit);
  });
});
