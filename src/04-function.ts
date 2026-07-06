

function add(a: number, b: number): number {
    return a + b;
}

// option parameters 

function greet(name: string, greeting?: string): string{
    if (greeting) {
        return `${greeting}  ${name} !`;
    }
    return `hello, ${name}`;
}

// default parameter
function multiply(a: number, b: number = 20): number {
    return a * b;
}

multiply(1,2);

// rest parameters
function sum(...numbers: number[]): number {
    console.log(numbers);
    return numbers.reduce((total, n) => total + n, 0 );
}

console.log(sum(1, 2, 3, 4, 5));

// arrow functions
const divide = (a: number, b: number) => a / b;

// Function types
let calculate: (x: number, y: number) => number;