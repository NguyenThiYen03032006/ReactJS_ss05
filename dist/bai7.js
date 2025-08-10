"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Book {
    id;
    title;
    author;
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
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
    updateById(newTitle, newAuthor) {
        this.title = newTitle;
        this.author = newAuthor;
    }
}
class Library {
    books = [];
    addBook(book) {
        this.books.push(book);
    }
    displayBook() {
        this.books.forEach((book) => console.log(`id: ${book.getId()} Title: ${book.getTitle()} Author: ${book.getAuthor()}`));
    }
    updateById(id, newTitle, newAuthor) {
        let book = this.books.find((val) => val.getId() === id);
        if (book) {
            book.updateById(newTitle, newAuthor);
        }
        else {
            console.log(`Khong tim thay sach co id ${id}`);
        }
    }
}
let book1 = new Book(11, 'aaaa', 'AAAAA');
let book2 = new Book(22, 'bbbb', 'BBBBB');
let book3 = new Book(33, 'cccc', 'CCCCC');
let book4 = new Book(44, 'dddd', 'DDDDD');
let book5 = new Book(55, 'eeee', 'EEEEE');
let list = new Library();
list.addBook(book1);
list.addBook(book2);
list.addBook(book3);
list.addBook(book4);
list.addBook(book5);
console.log('Danh sach truoc khi sua');
list.displayBook();
list.updateById(22, "Truyen Kieu", 'Nguyen Du');
console.log('Danh sach sau khi sua');
list.displayBook();
