//Elements
const calcButtons = document.querySelectorAll(".calcButton")
const screenCurrent = document.querySelector(".screenCurrent")
const screenNext = document.querySelector(".screenNext")

//Variables
let num1 = "";
let num2 = "";
let operator = "";
let result = "";

//Operations
function add(num1, num2) {
    return Number(num1) + Number(num2);
}

function subtract(num1, num2) {
    return Number(num1) - Number(num2);
}

function multiply(num1, num2) {
    return Number(num1) * Number(num2);
}

function divide(num1, num2) {
    return Number(num1) / Number(num2);
}

function calculate() {

        switch (operator) {
            case "+":
                return add(num1, num2)

            case "−":
                
                return subtract(num1, num2)

            case "×":
                
                return multiply(num1, num2)

            case "÷":
                
                return divide(num1, num2)
                
        }
}

//Checks each button for input
calcButtons.forEach(button => {
    button.addEventListener("click", () => {

        const value = button.textContent;
        screenCurrent.textContent += value;

    if (!isNaN(value)) { //Checks if the value is a number
        if (!operator) {
        num1 += value;
        
        }else{
        num2 += value;
        
        screenNext.textContent = calculate()
    }
    }

    else if (["+", "−", "×", "÷"].includes(value)) { //Checks if the value is an operator
        operator = value;
    }

    else if (value === "=") {

        result = calculate();
        screenCurrent.textContent = result;
        screenNext.textContent = "";
        num1 = result;
        num2 = "";
        operator = "";

    }
    console.log(num1, operator, num2)
    }) 
})

