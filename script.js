class Library{
    constructor(){
        this.books = []; //saari books ka record yaha par hai
    }
    addBook(books){
        this.books.push(...books);
    }
     listAllBooks() {
        this.books.forEach(function (book, index){
            console.log(`${index + 1} ) ${book.name} by ${book.author}`);
        });
     }
}

class Book{
    constructor(name, isbn, price, author){
        this.name = name;
        this.isbn = isbn;
        this.price = price;
        this.author = author;
        this.readStatus = false;
    }
    info(){
        console.log(`${this.readStatus ? "✅" : "❌"}${this.name} is written by ${this.author} and you have ${this.readStatus ? "read it" : "not read this book"} is availble at amazon at a price range of ${this.price}`);
    }

    changeReadStatus(){
       this.readStatus = !this.readStatus;
    }
}
let sitamau = new Library();
let book1 = new Book("wealth is Life" , "2djj3rjvne5nvnr", 120 , "Kanakneema");
let book2 = new Book("creative mind", "5eddgjh34jtwkejh", 230, "Qureshi");
let book3 = new Book("Relax mind", "5edbsdgnh34jtwkejh", 210, "Qureshi");

sitamau.addBook([book1,book2,book3]);
