// interface 

interface User {
    name: string;
    age: number;
    email?: string;
    readonly id: number;
}

// object type annotation
let user: User = {
    name: "hadiuzzaman",
    age: 27,
    id: 1,
}

user.name = "abc";
// user.id = 23


// interface with method
interface Product {
    name: string;
    price: number;
    getDiscount(percent: number): number;
}

const product: Product = {
    name: 'laptop g3',
    price: 27000,
    getDiscount(percentage: number) : number {
        return this.price * (percentage/100)
    }
}