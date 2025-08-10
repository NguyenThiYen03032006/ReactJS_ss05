"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Rectangle {
    width;
    height;
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    S() {
        return this.width * this.height;
    }
    P() {
        return 2 * (this.height + this.width);
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        return this.width = width;
    }
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        return this.height = height;
    }
}
let hcn = new Rectangle(20, 10);
console.log(`width: ${hcn.getWidth()} height: ${hcn.getHeight()} S: ${hcn.S()} P: ${hcn.P()}`);
hcn.setWidth(10);
hcn.setHeight(5);
console.log(`Sau cap nhat: width: ${hcn.getWidth()} height: ${hcn.getHeight()} S: ${hcn.S()} P: ${hcn.P()}`);
