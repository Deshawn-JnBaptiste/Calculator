let screenCurrent = document.querySelector(".screenCurrent")
let screenNext = document.querySelector(".screenNext")
const historyButton = document.querySelector(".historyButton")
const deleteButton = document.querySelector(".deleteButton")
const calcButtons = Array.from(document.querySelectorAll(".calcButton"))

//Gets clicked button
calcButtons.forEach((arr) => {
    arr.addEventListener("click", () => {
        console.log(arr.textContent)
    })
})


//Math Operations
function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    return num1 / num2;
}

//Initial Variables

let num1;
let num2;
let operator;