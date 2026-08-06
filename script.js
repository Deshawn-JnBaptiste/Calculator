//Elements
const calcButtons = document.querySelectorAll(".calcButton")
const screenCurrent = document.querySelector(".screenCurrent")
const screenNext = document.querySelector(".screenNext")

//Variables
let calculator = {
    num1: "",
    num2: "",
    operator: "",
    result: ""
};

const operators = ["+", "−", "×", "÷"];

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
    if (num2 == 0) {
        return null;
    }
    return Number(num1) / Number(num2);
}

function calculate(num1, operator, num2) {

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

function updateScreens(current, next) {
    screenCurrent.textContent = current;
    screenNext.textContent = next;
}

function clearScreen () {
    calculator.num1 = "";
    calculator.num2 = "";
    calculator.operator = "";
    calculator.result = "";
    updateScreens("","")
}

function deleteButton() {

    if (calculator.operator && calculator.num2) {
        calculator.num2 =  calculator.num2.slice(0, -1);
        screenCurrent.textContent = screenCurrent.textContent.slice(0, -1)
        
        if (!calculator.num2) {
            screenNext.textContent = "";    
        } else {    
            screenNext.textContent = calculate(
                calculator.num1,
                calculator.operator,
                calculator.num2
            );
        }

        } else if (calculator.operator) {
        calculator.operator = "";
        screenCurrent.textContent = screenCurrent.textContent.slice(0, -1)
            
        }else{
        calculator.num1 = calculator.num1.slice(0, -1);
        screenCurrent.textContent = screenCurrent.textContent.slice(0, -1)
    }
}

function plusMinus() {
    if (!calculator.operator && calculator.num1) {

        if (calculator.num1.includes("-")) {
            calculator.num1 = calculator.num1.slice(1);
            screenCurrent.textContent = calculator.num1;
        } else {
            calculator.num1 = "-" + calculator.num1;
            screenCurrent.textContent = calculator.num1;
        }
       

    }else if (calculator.num2){

        if (calculator.num2.includes("-")) {
            calculator.num2 = calculator.num2.slice(1);
           
        } else {
            calculator.num2 = "-" + calculator.num2;
            
        }
        screenCurrent.textContent = calculator.num1 + calculator.operator + calculator.num2;
        screenNext.textContent = calculate(
            calculator.num1,
            calculator.operator,
            calculator.num2
        );
    }
}

function handleInput(value) {

     if (!isNaN(value)) { //Checks if the value is a number
        if (screenCurrent.textContent === "Cannot divide by zero") {
            clearScreen();
        }
        if (!calculator.operator) {
        calculator.num1 += value;
        screenCurrent.textContent += value;

        }else{
        calculator.num2 += value;
        screenCurrent.textContent += value;

        screenNext.textContent = calculate(
            calculator.num1,
            calculator.operator,
            calculator.num2
        );
    }
    }

    else if (operators.includes(value)) { //Checks if the value is an operator
        if (calculator.num1 && calculator.operator && calculator.num2) {
            calculator.result = calculate(
            calculator.num1,
            calculator.operator,
            calculator.num2

            );
            screenCurrent.textContent = calculator.result; 
            screenCurrent.textContent += value;
            screenNext.textContent = "";
            calculator.num1 = String(calculator.result);
            calculator.num2 = "";
            calculator.operator = value;

        } else if (calculator.num1 && calculator.operator) {
            screenCurrent.textContent = screenCurrent.textContent.slice(0, -1)
            screenCurrent.textContent += value;
            calculator.operator = value;

        } else if (calculator.num1) {

        calculator.operator = value;
        screenCurrent.textContent += value;
}
        
    }

    else if (value === "=" && calculator.num1 &&  calculator.operator && calculator.num2) {

        calculator.result = calculate(
            calculator.num1,
            calculator.operator,
            calculator.num2
        );
        if (calculator.result == null) {
            updateScreens("Cannot divide by zero", "")
            calculator.num1 = "";
            calculator.num2 = "";
            calculator.operator = "";
        } else {
            updateScreens(calculator.result, "")
            calculator.num1 = String(calculator.result);
            calculator.num2 = "";
            calculator.operator = "";
        }
    }

    else if (value === "CLEAR") {
        clearScreen();
    }

    else if (value === ".") {
        if (!calculator.operator && !calculator.num1.includes(".")) {
        calculator.num1 += value;
        screenCurrent.textContent += value;

        }else if (!calculator.num2.includes(".")){
        calculator.num2 += value;
        screenCurrent.textContent += value;
        }

    
    }
    else if (value === "delete") {
        deleteButton();
    }

    else if (value ==="+/−") {
        plusMinus();
    }
}

//Checks each button for input
calcButtons.forEach(button => {
    button.addEventListener("click", () => {
        handleInput(button.textContent);

        console.table({
        calculator
        });
    }) 
})

