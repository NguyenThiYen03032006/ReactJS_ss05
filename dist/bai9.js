"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    year;
    constructor(id, title, author, year) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getYear() {
        return this.year;
    }
    updateById(newTitle, newAuthor, year) {
        this.title = newTitle;
        this.author = newAuthor;
        this.year = year;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    displayBook() {
        this.books.forEach((book) => console.log(`id: ${book.getId()} Title: ${book.getTitle()} Author: ${book.getAuthor()} Year: ${book.getYear()}`));
    }
    updateById(id, newTitle, newAuthor, newYear) {
        let book = this.books.find((val) => val.getId() === id);
        if (book) {
            book.updateById(newTitle, newAuthor, newYear);
        }
        else {
            console.log(`Khong tim thay sach co id ${id}`);
        }
    }
    deleteById(id) {
        let length = this.books.length;
        this.books = this.books.filter((b) => b.getId() !== id);
        if (this.books.length < length) {
            console.log(`Xoa thanh cong cuon sach co id ${id}`);
            return true;
        }
        else {
            console.log(`khong tim thay cuon sach co id ${id}`);
            return false;
        }
    }
}
let book1 = new Book(11, 'aaaa', 'AAAAA', 2000);
let book2 = new Book(22, 'bbbb', 'BBBBB', 1987);
let book3 = new Book(33, 'cccc', 'CCCCC', 2015);
let book4 = new Book(44, 'dddd', 'DDDDD', 2005);
let book5 = new Book(55, 'eeee', 'EEEEE', 1768);
let list = new Library();
list.addBook(book1);
list.addBook(book2);
list.addBook(book3);
list.addBook(book4);
list.addBook(book5);
console.log('Danh sach truoc khi sua');
list.displayBook();
console.log(`Tien hanh xoa cuon sach co id ${44}`);
if (list.deleteById(44)) {
    console.log('Danh sach sau khi xoa');
    list.displayBook();
}
list.updateById(22, "Kieu", 'Nguyen Du', 1820);
console.log('Danh sach sau khi sua');
list.displayBook();
