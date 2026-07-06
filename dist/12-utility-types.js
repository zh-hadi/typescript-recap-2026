"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
let updateTodo = {
    completed: true,
    title: 'partial todo list'
};
let updateTodoReq = {
    title: 'required title',
    description: '',
    completed: true,
    createdAt: new Date(),
    assingedTo: 'me'
};
let myTodo = {
    title: "Learn Typescript",
    description: "Completed tutorial",
    completed: false,
    createdAt: new Date(),
    assingedTo: "Hadiuzzaman",
};
let pages = {
    about: { title: 'ab', url: "//" },
    Contact: { title: 'contact', url: 'abc' }
};
// ReturnType - get return type of function 
function createUser() {
    return {
        id: 1,
        name: "hadiuzzaman",
        email: "hadiuzzaman@gmail.com"
    };
}
