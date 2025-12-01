const display = document.querySelector("#display");

const numbers = document.querySelectorAll(".numbers");

function displayNumber(number) {
    display.textContent = number;
}

numbers.forEach((number) => {
    number.addEventListener("click", () => {
    displayNumber(number.textContent);
});
});
