//how to take input from terminal in js
let prompt = require("prompt-sync")();
let age = prompt("Enter your age ");
let salary = prompt("Enter your salary ");
console.log(`age is ${age} and salary is ${salary}`);
console.log(typeof(salary));
console.log(typeof(age));
