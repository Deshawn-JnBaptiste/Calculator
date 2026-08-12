//Elements
const calcButtons = document.querySelectorAll(".calcButton:not(#historyButton)")
const screenCurrent = document.querySelector(".screenCurrent")
const screenNext = document.querySelector(".screenNext")
const historyScreen = document.querySelector(".historyScreen")
const historyButton = document.querySelector("#historyButton")
const historyButtonImage = document.querySelector("#historyButtonImage")
const clearHistoryButton = document.querySelector(".clearHistoryButton")
const historyContainer = document.querySelector(".historyContainer")


//Variables
let calculator = {
    num1: "",
    num2: "",
    operator: "",
    result: ""
};

let history = [];
let historyOpen = false;

const operators = ["+", "−", "×", "÷"];

function updateHistory() {
    historyScreen.textContent = "";

    history.forEach(item => {
        const historyItem = document.createElement("div");
        const expression = document.createElement("div");
        const result = document.createElement("div");
        const equalSign = document.createElement("div");
        const topLine = document.createElement("div");
        historyItem.classList.add("historyItem");
        topLine.classList.add("historyTopLine");
        result.classList.add("historyResult");
        
        expression.textContent = item.expression;
        result.textContent = item.result;
        equalSign.textContent = "="
 
        historyItem.appendChild(topLine)
        topLine.appendChild(expression)
        topLine.appendChild(equalSign)
        historyItem.appendChild(result)

        historyScreen.appendChild(historyItem);

        historyItem.addEventListener("click", ()=> {
            
            handleClear();
            updateScreenCurrent(item.result);
            calculator.num1 = String(item.result);
        })
    });
}

function clearHistory() {
    history = [];
    updateHistory();
}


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

function roundResult(result) {
    if (result === null) {
        return null;
    }  
        return Number(result.toFixed(6));
    
}

function calculate(num1, operator, num2) {

        switch (operator) {
            case "+":
                return roundResult(add(num1, num2));

            case "−":
                
                return roundResult(subtract(num1, num2));

            case "×":
                
                return roundResult(multiply(num1, num2));

            case "÷":
                
                return roundResult(divide(num1, num2));
                
            default:
                return null;
        }
}

function updateScreens(current, next) {
    updateScreenCurrent(current);
    updateScreenNext(next);
}

function updateScreenCurrent(current) {
     screenCurrent.textContent = current;
}

function updateScreenNext(next) {
    screenNext.textContent = next;
}

function appendScreenCurrent(current) {
    screenCurrent.textContent += current;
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
        updateScreenCurrent(screenCurrent.textContent.slice(0, -1))
        
        if (!calculator.num2) {
            updateScreenNext("");    
        } else {    
            updateScreenNext(calculate(
                calculator.num1,
                calculator.operator,
                calculator.num2
            ));
        }

        } else if (calculator.operator) {
        calculator.operator = "";
        updateScreenCurrent(screenCurrent.textContent.slice(0, -1));
            
        }else{
        calculator.num1 = calculator.num1.slice(0, -1);
        updateScreenCurrent(screenCurrent.textContent.slice(0, -1));
    }
}

function handlePlusMinus() {
    if (!calculator.operator && calculator.num1) {

        if (calculator.num1.includes("-")) {
            calculator.num1 = calculator.num1.slice(1);
            updateScreenCurrent(calculator.num1);
        } else {
            calculator.num1 = "-" + calculator.num1;
            updateScreenCurrent(calculator.num1);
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
        appendScreenCurrent(value);

    }else{
        calculator.num2 += value;
        appendScreenCurrent(value);

        updateScreenNext(calculate(
            calculator.num1,
            calculator.operator,
            calculator.num2
        ));
    }
}

function handleOperator(value) {
    if (calculator.num1 && calculator.operator && calculator.num2) {
            calculator.result = calculate(
            calculator.num1,
            calculator.operator,
            calculator.num2);

            updateScreenCurrent(calculator.result);
            appendScreenCurrent(value);
            updateScreenNext("");
            calculator.num1 = String(calculator.result);
            calculator.num2 = "";
            calculator.operator = value;

    } else if (calculator.num1 && calculator.operator) {
            updateScreenCurrent(screenCurrent.textContent.slice(0, -1));
            appendScreenCurrent(value);
            calculator.operator = value;

    } else if (calculator.num1) {
            calculator.operator = value;
            appendScreenCurrent(value)
        };
}

function handleEquals() {
    calculator.result = calculate(
        calculator.num1,
        calculator.operator,
        calculator.num2
        );

    history.push({
        expression: `${calculator.num1}${calculator.operator}${calculator.num2}`,
        result: calculator.result
    })
    updateHistory()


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
    console.table(history);
}

function handleDecimal(value) {
    if (!calculator.operator && !calculator.num1.includes(".")) {
        if (!calculator.num1) {
        calculator.num1 += "0" + value;
        appendScreenCurrent("0" + value);
        } else {
        calculator.num1 += value;
        appendScreenCurrent(value);
        }
        

    }else if (calculator.operator && !calculator.num2.includes(".")){
        if (!calculator.num2) {
        calculator.num2 += "0" + value;
        appendScreenCurrent("0" + value);
        } else {
        calculator.num2 += value;
        appendScreenCurrent(value);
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

    else if (value === "AC") {
        handleClear();
    }

    else if (value === ".") {
        handleDecimal(value);
    }
    
    else if (value === "C") {
        handleDelete();
    }

    else if (value ==="+/−") {
        handlePlusMinus();
    }
}

//Checks each button for input
calcButtons.forEach(button => {
    button.addEventListener("click", () => {
        console.log(button.textContent);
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
        key = "AC"
    }

    if (key === "Backspace") {
        key = "C"
    }

    handleInput(key)
    console.table({
        calculator
    })
})

historyButton.addEventListener("click", () => {
   historyOpen = !historyOpen;
   
   if (historyOpen) {
        historyContainer.classList.add("open")
        historyButtonImage.src = "images/calculator.svg"
   } else {
        historyContainer.classList.remove("open");
        historyButtonImage.src = "images/clock.svg"
   }
})

clearHistoryButton.addEventListener("click", () => {
    clearHistory();
})
