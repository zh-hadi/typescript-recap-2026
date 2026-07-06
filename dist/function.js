"use strict";
function add(a, b) {
    return a + b;
}
// option parameters 
function greet(name, greeting) {
    if (greeting) {
        return `${greeting}  ${name} !`;
    }
    return `hello, ${name}`;
}
// default parameter
function multiply(a, b = 20) {
    return a * b;
}
multiply(1, 2);
// rest parameters
function sum(...numbers) {
    console.log(numbers);
    return numbers.reduce((total, n) => total + n, 0);
}
console.log(sum(1, 2, 3, 4, 5));
// arrow functions
const divide = (a, b) => a / b;
// Function types
let calculate;
