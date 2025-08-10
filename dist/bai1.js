"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    name;
    year;
    company;
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
}
let oTo = new Vehicle('O to', 2019, 'Honda');
let xeMay = new Vehicle('Xe may', 2021, 'Galaxy');
function display(vehicle) {
    console.log(` xe: ${vehicle.name} nam san xuat: ${vehicle.year} hang: ${vehicle.company}`);
}
display(oTo);
display(xeMay);
