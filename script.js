const myLibrary = [];

function Book(title, author, pages) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.id = crypto.randomUUID();
}

function addBookToLibrary(title, author, pages) {
    const newBook = new Book(title, author, pages);
    myLibrary.push(newBook);
}

function displayBooks() {
    const libraryContainer = document.getElementById("library-container");
    // Clear previous content
    libraryContainer.innerHTML = ""; 

    for (let i = 0; i < myLibrary.length; i++) {
        const book = myLibrary[i];

        const bookCard = document.createElement("div");
        bookCard.textContent = `${book.title} by ${book.author}, ${book.pages} pages`;
        libraryContainer.appendChild(bookCard);
    }
}

const newBookButton = document.getElementById("new-book-btn");
newBookButton.addEventListener("click", function(){
    addBookToLibrary("New Book", "Unknown Author", 100);
    displayBooks();
});

const form = document.getElementById("book-form");
form.addEventListener("submit", function(event) {
    // Prevent form from submitting normally
    event.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = parseInt(document.getElementById("pages").value);
    
    addBookToLibrary(title, author, pages);
    displayBooks();
});

















// Testing book creation and adding to library
//addBookToLibrary("The Great Gatsby", "F. Scott Fitzgerald", 180);
//addBookToLibrary("The Hobbit", "Tolkien", 300);
console.log(myLibrary);
//displayBooks();

console.log("JS is connected");