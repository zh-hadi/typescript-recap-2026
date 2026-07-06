"use strict";
// Generics in Typescript 
function identity(arg) {
    return arg;
}
let output1 = identity("subscribe");
let output2 = identity(100);
// Generics with arrays
function getFirstElement(arr) {
    return arr[0];
}
let myNum = getFirstElement([1, 2, 3]);
let myName = getFirstElement(["Hadiuzzaman", "Rony", "Akash"]);
let stringNumberPair = {
    key: {
        name: "a",
        myKey: ""
    },
    value: 25
};
// generic classes 
class DataStorage {
    constructor() {
        this.data = [];
    }
    addItem(item) {
        this.data.push(item);
    }
    removeItem(item) {
        this.data = this.data.filter((i) => i !== item);
    }
    getItems() {
        return [...this.data];
    }
}
let textStorage = new DataStorage();
textStorage.addItem("hello");
function logLenght(args) {
    console.log(args.length);
    return args;
}
logLenght("hello");
logLenght([1, 2, 3]);
