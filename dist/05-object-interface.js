"use strict";
// interface 
// object type annotation
let user = {
    name: "hadiuzzaman",
    age: 27,
    id: 1,
};
user.name = "abc";
const product = {
    name: 'laptop g3',
    price: 27000,
    getDiscount(percentage) {
        return this.price * (percentage / 100);
    }
};
