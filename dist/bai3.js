"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Employee {
    name;
    company;
    phone;
    constructor(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    printInfor() {
        console.log(`name: ${this.name} company: ${this.company} phone: ${this.phone}`);
    }
}
let manager = new Employee('john', 'samsung', '0987654321');
manager.printInfor();
