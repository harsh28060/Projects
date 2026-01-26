const myButton = document.getElementById("myButton");
const myLable = document.getElementById("myLable");

const max = 6;
const min = 1;

let randomNum;

document.getElementById("myButton").onclick = function(){
    randomNum = Math.floor(Math.random() * max) + min;
    myLable.textContent = randomNum;
}