"use strict";
// Type assertions
let someValue = "Subscribe to RoadsideColer";
let strLength = someValue.length;
//or
let strLength2 = someValue.length;
// Type guards 
function processValue(value) {
    if (typeof value === 'string') {
        console.log(value.toUpperCase);
    }
    else {
        console.log(value.toFixed);
    }
}
// instanceof type guard
class Dog {
    bark() {
        console.log("Woof!");
    }
}
class Cat {
    meow() {
        console.log("Meow!");
    }
}
function makeSound(animal) {
    if (animal instanceof Dog) {
        animal.bark();
    }
    else {
        animal.meow();
    }
}
