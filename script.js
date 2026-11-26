
const display = document.getElementById("result");

let expression = "";
let justCalculated = false;

// Add numbers
function appendNumber(number) {

    if (justCalculated) {
        expression = "";
        justCalculated = false;
    }

    expression += number;
    display.value = expression;
}

// Add operators
function appendOperator(operator) {

    justCalculated = false;

    if (expression === "" && operator !== "-") {
        return;
    }

    if (/[+\-*/.]$/.test(expression)) {
        expression = expression.slice(0, -1);
    }

    expression += operator;
    display.value = expression;
}

// Clear calculator
function clearDisplay() {
    expression = "";
    display.value = "0";
    justCalculated = false;
}

// Calculate result
function calculate() {

    try {

        if (!expression ||
            !/^[0-9+\-*/.]+$/.test(expression) ||
            !/\d$/.test(expression)) {
            throw new Error("Invalid");
        }

        let result = Function(
            '"use strict"; return (' + expression + ')'
        )();

        if (!Number.isFinite(result)) {
            throw new Error("Invalid");
        }

        expression = String(Number(result.toPrecision(12)));
        display.value = expression;
        justCalculated = true;

    } catch {

        display.value = "Error";
        expression = "";
        justCalculated = false;

    }
}

// Keyboard support
document.addEventListener("keydown", function(event) {

    if (/^[0-9]$/.test(event.key)) {
        appendNumber(event.key);
    }

    else if (["+", "-", "*", "/"].includes(event.key)) {
        appendOperator(event.key);
    }

    else if (event.key === "Enter" || event.key === "=") {
        calculate();
    }

    else if (event.key === "Escape") {
        clearDisplay();
    }

    else if (event.key === "Backspace") {
        expression = expression.slice(0, -1);
        display.value = expression || "0";
        justCalculated = false;
    }

});
