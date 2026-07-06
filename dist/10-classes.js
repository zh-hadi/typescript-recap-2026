"use strict";
class Person {
    constructor(name, age, email) {
        this.name = name;
        this.age = age;
        this.email = email;
    }
    // method 
    introduce() {
        return `Hi, I'm ${this.name} and I'm ${this.age} years old.`;
    }
    // Getter
    getName() {
        return this.name;
    }
    // setter 
    setName(name) {
        this.name = name;
    }
}
class Employee {
    constructor(id, name, department) {
        this.id = id;
        this.name = name;
        this.department = department;
    }
    getDetails() {
        return `${this.name} works in ${this.department}`;
    }
}
const emp1 = new Employee(12, 'Anjon', 'Manager');
console.log(emp1.getDetails());
class Manager extends Employee {
    constructor(id, name, department, teamSize) {
        super(id, name, department);
        this.teamSize = teamSize;
    }
    getTeamInfo() {
        return `${this.name} manages ${this.teamSize} people`;
    }
}
const anjon = new Manager(101, "Anjon Kumar", "Generel Departemnt", 14);
console.log(anjon.getDetails());
console.log(anjon.getTeamInfo());
