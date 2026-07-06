import { create } from "node:domain";

interface  Todo {
    title: string;
    description?: string;
    completed?: boolean;
    createdAt: Date;
    assingedTo: string;
}
// Parital - makes all properties optional
type PartialTodo = Partial<Todo>;
let updateTodo: PartialTodo = {
    completed: true,
    title: 'partial todo list'
}


// Required - makes all properties required
type RequiredTodo = Required<Todo>;
let updateTodoReq: RequiredTodo = {
    title: 'required title',
    description: '',
    completed: true,
    createdAt: new Date(),
    assingedTo: 'me'
}

// Readonly - makes all properties readonly
type ReadOnlyTodo = Readonly<Todo>;
let myTodo: ReadOnlyTodo = {
    title: "Learn Typescript",
    description: "Completed tutorial",
    completed: false,
    createdAt: new Date(),
    assingedTo: "Hadiuzzaman",
}

// myTodo.completed = true;

// Pick - pick specific properties
type TodoPreview = Pick<Todo, "title" | "completed">;

// Omit - Omit specific properties
type TodoWithoutDate = Omit<Todo, "createdAt" >;

// Record - construct object type with specific keys and value
type PageInfo = {
    title: string;
    url: string;
}

type Pages =  "about" | "Contact";

type Merged = Record<Pages, PageInfo>;

let pages: Merged = {
    about: {title: 'ab', url: "//"},
    Contact: {title: 'contact', url: 'abc'}
}


// ReturnType - get return type of function 


function createUser() {
    return {
        id: 1,
        name: "hadiuzzaman",
        email: "hadiuzzaman@gmail.com"
    }
}

type UserType = ReturnType<typeof createUser>;