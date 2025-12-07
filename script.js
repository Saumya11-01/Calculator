const display = document.getElementById("display");
const buttons = document.querySelectorAll(".btn");
const equals = document.getElementById("equals");
const clear = document.getElementById("clear");

let currentInput = "";

// Button click functionality
buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.getAttribute("data-value");
        if (value) {
            currentInput += value;
            display.value = currentInput;
        }
    });
});

// Equals button
equals.addEventListener("click", calculate);

// Clear button
clear.addEventListener("click", () => {
    currentInput = "";
    display.value = "";
});

// Calculate function
function calculate() {
    try {
        currentInput = eval(currentInput).toString();
        display.value = currentInput;
    } catch (error) {
        display.value = "Error";
        currentInput = "";
    }
}

// Keyboard support
document.addEventListener("keydown", (event) => {
    const key = event.key;

    if (/\d/.test(key) || key === "." || key === "+" || key === "-" || key === "*" || key === "/") {
        currentInput += key;
        display.value = currentInput;
    } else if (key === "Enter") {
        calculate();
    } else if (key === "Backspace") {
        currentInput = currentInput.slice(0, -1);
        display.value = currentInput;
    } else if (key.toLowerCase() === "c") {
        currentInput = "";
        display.value = "";
    }
});
