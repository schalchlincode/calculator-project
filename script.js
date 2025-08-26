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
const digitButtons = document.querySelectorAll("[data-digit]");

let firstOperand = null;
let currentOperator = null;
let shouldResetDisplay = false;

const operatorButtons = document.querySelectorAll("[data-operator]");
const equalsBtn = document.getElementById("equals");

clearBtn.addEventListener("click", () => {
  display.textContent = "0";
});

deleteBtn.addEventListener("click", () => {
  display.textContent = display.textContent.slice(0, -1) || "0";
});

function appendDigit(digit) {
  if (display.textContent === "0" || shouldResetDisplay) {
    display.textContent = digit;
    shouldResetDisplay = false;
  } else {
    display.textContent += digit;
  }
}

digitButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    appendDigit(btn.dataset.digit);
  });
});

operatorButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    firstOperand = Number(display.textContent);

    currentOperator = btn.dataset.operator;
    shouldResetDisplay = true;
  });
});

function operate(op, a, b) {
  switch (op) {
    case "add":
      return add(a, b);
    case "subtract":
      return subtract(a, b);
    case "multiply":
      return multiply(a, b);
    case "divide":
      return divide(a, b);
    default:
      return b;
  }
}

equalsBtn.addEventListener("click", () => {
  if (currentOperator && firstOperand !== null) {
    const secondOperand = Number(display.textContent);
    const result = operate(currentOperator, firstOperand, secondOperand);

    display.textContent = String(result);

    firstOperand = null;
    currentOperator = null;
    shouldResetDisplay = true;
  }
});
