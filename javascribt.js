class Book {
    #isAvailable;
    constructor(category,author,title,isAvailable=true){
        this.category=category;
        this.author=author;
        this.title=title;
        this.#isAvailable=isAvailable;
    }
    get isAvailable(){
        return this.#isAvailable;
    }
    toggleAvailable(){
        this.#isAvailable=!this.#isAvailable
    }
    displayInfo(){
        return `category: ${this.category}, author: ${this.author}, title: ${this.title} ${this.#isAvailable ? 'available' : 'not available'}`;
    }
    getlocation(){
        throw new Error ('this book have not location yet');
    }
}

class RefrenceBook extends Book {
    constructor(category,author,title,locationcode,isAvailable=true){
        super(category,author,title,isAvailable);
        this.locationcode=locationcode;
    }
    displayInfo(){
        return super.displayInfo()+`  location: ${this.locationcode}`;
    }
    getlocation(){
        return this.locationcode;
    }
}

class Library {
    constructor(){
        this.books=[];
    }
    printBook(){
        for(let i=0;i<this.books.length;i++){
            console.log(this.books[i].displayInfo());
        }
    }
    addBook(b){
        this.books.push(b);
    }
    removeBook(b){
        this.books=this.books.filter(item => item !== b);
    }
    searchBook(title){
        return this.books.find(book => book.title === title) || "could not find this book";
    }
    toggleAvailability(b1){
        b1.toggleAvailable();
    }
    filterByCategory(category) {
        if (!category) return this.books;
        return this.books.filter(b => b.category === category);
    }
}

function renderBooks(books){
    const container=document.getElementById("book-container"); 
    container.innerHTML="";
    books.forEach(book => {
        const card=document.createElement("div");
        card.className="book-card";
        card.innerHTML=`
            <h3 id="title">${book.title}</h3>
            <p id="text">author: ${book.author}</p>
            <p id="text">category: ${book.category}</p>
            <p id="text">${book.isAvailable ? 'available' : 'not available'}</p>
            <button id="button">change availability</button>
        `;
        card.querySelector("button").addEventListener("click", () => {
            book.toggleAvailable();
            renderBooks(books);
        });
        container.appendChild(card);
    });
}

const b1=new Book("react basic","programer ali","learning front-end");
const b2=new Book("laravel basic","programer zein","learning back-end");
const b3=new Book("flutter basic","programer mohamad","learning flutter");
const b4=new Book("angular basic","programer nour","learning front-end");
const b5=new Book("ui/ux basic","programer walid","learning design");
const b6=new Book("angular basic","programer mazen","learning front-end");
const b7=new Book("react basic","programer wadah","learning front-end");
const l1=new Library();
const rb=new RefrenceBook("react basic","programer ali","learning front-end","A-12");

l1.addBook(b1);
l1.addBook(b2);
l1.addBook(b3);
l1.addBook(b4);
l1.addBook(b5);
l1.addBook(b6);
l1.addBook(b7);


document.getElementById("search-input").addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = l1.books.filter(book =>
        book.title.toLowerCase().includes(searchTerm) ||
        book.author.toLowerCase().includes(searchTerm)
    );
    renderBooks(filtered);
});

document.getElementById("categoryFilter").addEventListener("change", (e) => {
    const category = e.target.value;
    if (category === "all") {
        renderBooks(l1.books);
    } else {
        const filtered = l1.books.filter(book => book.category === category);
        renderBooks(filtered);
    }
});

