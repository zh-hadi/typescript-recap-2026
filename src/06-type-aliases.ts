// type alias

type Point  = {
    x: number;
    y: number;
}

const point: Point = {x: 20, y: 30};

// type alias for primitives

type ID = string | number;

let userId: ID = "abc23243";
let productId : ID = 22222;



/// defferent between type and interface

interface Animal { 
    name: string;
}


// type cannot extends 
interface Dog1 extends Animal {
    breed: string;
}

const dog : Dog1 = {
    name: 'lio',
    breed: 'yesss',
}

interface Machine {
    name: string;
}

interface Machine {
    age: number;
}

const car: Machine = {
    name: 'w3',
    age: 20
}

// Use interfaces for object shpaes
// type aliases for unions/intersections

