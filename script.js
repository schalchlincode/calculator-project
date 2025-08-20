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

const btn1 = document.getElementById("btn1");

btn1.addEventListener("click", function () {
  if (display.textContent === "0") {
    display.textContent = "1";
  } else {
    display.textContent += "1";
  }
});
