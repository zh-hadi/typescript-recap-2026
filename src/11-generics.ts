// Generics in Typescript 
function identity<Mytype>(arg: Mytype):Mytype{
    return arg;
}

let output1 = identity<string>("subscribe");
let output2 = identity<number>(100);


// Generics with arrays

function getFirstElement<T>(arr: T[]): T | undefined{
    return arr[0];
}

let myNum = getFirstElement([1, 2, 3]);
let myName = getFirstElement(["Hadiuzzaman", "Rony", "Akash"]);



// Generic interfaces 
interface KeyValuePair<K, V> {
    key: {
        name: string;
        myKey: K;
    }
    value: V;
}

let stringNumberPair: KeyValuePair<string, number> = {
    key: {
        name: "a",
        myKey: ""
    },
    value: 25
}



// generic classes 
class DataStorage<T> {
    private data : T[] = [];

    addItem(item: T): void {
        this.data.push(item);
    }

    removeItem(item: T): void {
        this.data = this.data.filter((i) => i !== item);
    }

    getItems(): T[] {
        return [...this.data]
    }
}

let textStorage = new DataStorage<string>();
textStorage.addItem("hello");



// generic constraints

interface Lengthwise {
    length: number;
}

function logLenght<T extends Lengthwise>(args: T): T {
    console.log(args.length);
    return args;
}

logLenght("hello");
logLenght([1, 2, 3]);