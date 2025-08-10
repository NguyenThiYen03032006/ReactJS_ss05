"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    id;
    constructor(name, year, company, id) {
        this.name = name;
        this.year = year;
        this.company = company;
        this.id = id;
    }
    display() {
        console.log(`name: ${this.name} year: ${this.year} company: ${this.company} id: ${this.id}`);
    }
}
let oto = new Vehicle('oto', 2019, 'Honda', 1234);
oto.display();
