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
                return Number(add(num1, num2).toFixed(6))

            case "−":
                
                return Number(subtract(num1, num2).toFixed(6))

            case "×":
                
                return Number(multiply(num1, num2).toFixed(6))

            case "÷":
                
                return Number(divide(num1, num2).toFixed(6))
                
            default:
                return null;
        }
}

function updateScreens(current, next) {
    screenCurrent.textContent = current;
    screenNext.textContent = next;
}

function handleClear () {
    calculator.num1 = "";
    calculator.num2 = "";
    calculator.operator = "";
    calculator.result = "";
    updateScreens("","")
}

function handleDelete() {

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

function handlePlusMinus() {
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
        updateScreens(calculator.num1 + calculator.operator + calculator.num2,
            calculate(calculator.num1, calculator.operator, calculator.num2 )
        );
    }
}

function handleNumber(value) {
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

function handleOperator(value) {
    if (calculator.num1 && calculator.operator && calculator.num2) {
            calculator.result = calculate(
            calculator.num1,
            calculator.operator,
            calculator.num2);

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
            screenCurrent.textContent += value;}
}

function handleEquals() {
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

function handleDecimal(value) {
    if (!calculator.operator && !calculator.num1.includes(".")) {
        if (!calculator.num1) {
        calculator.num1 += "0" + value;
        screenCurrent.textContent += "0" + value;
        } else {
        calculator.num1 += value;
        screenCurrent.textContent += value;
        }
        

    }else if (calculator.operator && !calculator.num2.includes(".")){
        if (!calculator.num2) {
        calculator.num2 += "0" + value;
        screenCurrent.textContent += "0" + value;
        } else {
        calculator.num2 += value;
        screenCurrent.textContent += value;
        }
    }
}

function handleInput(value) {
    if (screenCurrent.textContent === "Cannot divide by zero") {
        handleClear();
    }

    if (!isNaN(value)) { //Checks if the value is a number
        handleNumber(value);
    }

    else if (operators.includes(value)) { //Checks if the value is an operator
        handleOperator(value);
    }

    else if (value === "=" && calculator.num1 &&  calculator.operator && calculator.num2) {
        handleEquals();
    }

    else if (value === "CLEAR") {
        handleClear();
    }

    else if (value === ".") {
        handleDecimal(value);
    }
    
    else if (value === "delete") {
        handleDelete();
    }

    else if (value ==="+/−") {
        handlePlusMinus();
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

//Checks for keyboard presses
document.addEventListener("keydown", (event) => {
    let key = event.key;

    if (key === "*") {
        key = "×";
    }

    if (key === "/") {
        key = "÷";
    }

    if (key === "-") {
        key = "−"
    }

    if (key === "Enter") {
        key = "="
    }

    if (key === "Escape") {
        key = "CLEAR"
    }

    if (key === "Backspace") {
        key = "delete"
    }

    handleInput(key)
    console.table({
        calculator
    })
})
