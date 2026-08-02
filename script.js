//Elements
const calcButtons = document.querySelectorAll(".calcButton")
const screenCurrent = document.querySelector(".screenCurrent")

//Variables
let num1 = "";
let num2 = "";
let operator = "";
let result = "";


//Checks each button
calcButtons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        screenCurrent.textContent += value;

    if (!isNaN(value)) { //Checks if the value is a number
        if (!operator) {
        num1 += value;
        
        }else{
        num2 += value;
        }
    }

    else if (["+", "−", "×", "÷"].includes(value)) { //Checks if the value is an operator
        operator = value
    }

    else if (value === "=") {

        switch (operator) {

            case "+":
                add(num1, num2)
                break;

            case "−":
                
                subtract(num1, num2)
                break;

            case "×":
                
                multiply(num1, num2)
                break;

            case "÷":
                
                divide(num1, num2)
                break;
        }
    }

        console.log(num1, operator, num2)
    }) 
})

