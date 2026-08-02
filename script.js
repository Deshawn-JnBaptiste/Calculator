//Elements
const calcButtons = document.querySelectorAll(".calcButton")
const screenCurrent = document.querySelector(".screenCurrent")

//Checks each button
calcButtons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;
        screenCurrent.textContent += value;
    }) 
})

let num1 = "";
let num2 = "";
let operator = "";