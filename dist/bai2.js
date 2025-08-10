"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Student {
    id;
    age;
    email;
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
}
let listStudent = [
    new Student(1, 19, 'st1.email'),
    new Student(2, 18, 'st2.email'),
    new Student(3, 20, 'st3.email'),
];
listStudent.forEach((student) => console.log(`id: ${student.id} age: ${student.age} email: ${student.email}`));
