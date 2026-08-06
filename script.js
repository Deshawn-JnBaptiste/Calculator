//Elements
const calcButtons = document.querySelectorAll(".calcButton")
const screenCurrent = document.querySelector(".screenCurrent")
const screenNext = document.querySelector(".screenNext")

//Variables
let num1 = "";
let num2 = "";
let result = "";
let operator = "";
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

function clearScreen () {
    num1 = "";
    num2 = "";
    operator = "";
    result = "";
    screenCurrent.textContent = "";
    screenNext.textContent = "";
}

function deleteButton() {

    if (operator && num2) {
        num2 =  num2.slice(0, -1);
        screenCurrent.textContent = screenCurrent.textContent.slice(0, -1)
        if (!num2) {
            screenNext.textContent = "";
        } else {    
            screenNext.textContent = calculate();
        }
        

        } else if (operator) {
        operator = "";
        screenCurrent.textContent = screenCurrent.textContent.slice(0, -1)
       
            
        }else{
        num1 = num1.slice(0, -1);
        screenCurrent.textContent = screenCurrent.textContent.slice(0, -1)
       


    }
}

function plusMinus() {
    if (!operator && num1) {

        if (num1.includes("-")) {
            num1 = num1.slice(1);
            screenCurrent.textContent = num1;
        } else {
            num1 = "-" + num1;
            screenCurrent.textContent = num1;
        }
       

    }else if (num2){
        if (num2.includes("-")) {
            num2 = num2.slice(1);
           
        } else {
            num2 = "-" + num2;
            
        }
        screenCurrent.textContent = num1 + operator + num2;
        screenNext.textContent = calculate()
        
        }
}

function handleInput(value) {

     if (!isNaN(value)) { //Checks if the value is a number
        if (screenCurrent.textContent === "Cannot divide by zero") {
            clearScreen();
        }
        if (!operator) {
        num1 += value;
        screenCurrent.textContent += value;

        }else{
        num2 += value;
        screenCurrent.textContent += value;

        screenNext.textContent = calculate()
    }
    }

    else if (operators.includes(value)) { //Checks if the value is an operator
        if (num1 && operator && num2) {
            result = calculate();
            screenCurrent.textContent = result; 
            screenCurrent.textContent += value;
            screenNext.textContent = "";
            num1 = String(result);
            num2 = "";
            operator = value;

        } else if (num1 && operator) {
            screenCurrent.textContent = screenCurrent.textContent.slice(0, -1)
            screenCurrent.textContent += value;
            operator = value;

        } else if (num1) {

        operator = value;
        screenCurrent.textContent += value;
}
        
    }

    else if (value === "=" && num1 &&  operator && num2) {

        result = calculate();
        if (result == null) {
            screenCurrent.textContent = "Cannot divide by zero";
            screenNext.textContent = "";
            num1 = "";
            num2 = "";
            operator = "";
        } else {
            screenCurrent.textContent = result;
            screenNext.textContent = "";
            num1 = String(result);
            num2 = "";
            operator = "";
        }
        

    }

    else if (value === "CLEAR") {
        clearScreen();
    }

    else if (value === ".") {
        if (!operator && !num1.includes(".")) {
        num1 += value;
        screenCurrent.textContent += value;

        }else if (!num2.includes(".")){
        num2 += value;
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
        num1,
        operator,
        num2,
        result
        });
    }) 
})

