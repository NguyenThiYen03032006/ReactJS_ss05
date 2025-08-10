class Book{
    private id: number
    private title: string
    private author: string
    constructor( id: number, title: string, author: string){
        this.id=id
        this.title=title
        this.author=author
    }
    getId(): number{
        return this.id
    }
    getTitle(): string{
        return this.title
    }
    getAuthor(): string{
        return this.author
    }
    updateById(newTitle: string, newAuthor: string): void{
        this.title= newTitle
        this.author=newAuthor
    }
}
class Library{
    private books: Book[]=[]
    
    addBook(book: Book): void{
         this.books.push(book)
    }
    displayBook():void{
        this.books.forEach((book)=>console.log(`id: ${book.getId()} Title: ${book.getTitle()} Author: ${book.getAuthor()}`))
    }

    updateById(id: number, newTitle: string, newAuthor: string): void{
        let book= this.books.find((val)=>val.getId()===id)
        if(book){
            book.updateById(newTitle, newAuthor)
        }else{
            console.log(`Khong tim thay sach co id ${id}`)
        }
        
    }
}

let book1= new Book(11,'aaaa','AAAAA')
let book2= new Book(22,'bbbb','BBBBB')
let book3= new Book(33,'cccc','CCCCC')
let book4= new Book(44,'dddd','DDDDD')
let book5= new Book(55,'eeee','EEEEE')
let list= new Library()

list.addBook(book1)
list.addBook(book2)
list.addBook(book3)
list.addBook(book4)
list.addBook(book5)
console.log('Danh sach truoc khi sua')
list.displayBook()

list.updateById(22,"Truyen Kieu",'Nguyen Du')
console.log('Danh sach sau khi sua')
list.displayBook()
