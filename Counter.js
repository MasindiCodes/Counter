const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const number = document.getElementById("number");
let counter = 0;

increase.addEventListener("click", event =>{
    counter++;
    number.textContent = counter;
});

decrease.addEventListener("click",event =>{
    counter--;
    number.textContent = counter;
});

