let myLibrary = [];

const table = document.querySelector('tbody');
const modal = document.getElementById('modal');
const modalOverlay = document.getElementById('modal-overlay');
const body = document.querySelector('body');


const form = document.getElementById('myForm');

form.addEventListener('submit', function(event) {
  event.preventDefault(); // Stops the form from submitting
});

function openModal() {
    modal.style.display = 'block';
    modalOverlay.style.display = 'block';
}

function closeModal() {
    modal.style.display = 'none';
    modalOverlay.style.display = 'none';
}

function Book(name, author, pages, status) {
    this.id = crypto.randomUUID();
    this.name = name;
    this.author = author;
    this.pages = pages;
    this.status = status;
}


function addBookToLibrary() {
    const book = new Book("lol", "jk rowling", 33, "unread");
    myLibrary.push(book);
}

addBookToLibrary();

function displayBooks() {
    myLibrary.forEach(book => {
        let name = document.createElement('td');
        let author = document.createElement('td');
        let pages = document.createElement('td');
        let status = document.createElement('td');
        let delBtn = document.createElement('button');
        let statBtn = document.createElement('button');

        let delTd = document.createElement('td');
        delBtn.innerHTML = 'delete';
        delBtn.addEventListener('click',() => {
            deleteBook(book);
        })
        delTd.appendChild(delBtn);

        statBtn.innerHTML = 'stat';
        let statTd = document.createElement('td');
        statBtn.addEventListener('click', () => {
            changeStat(book);
        })
        statTd.appendChild(statBtn);

        name.innerHTML = book.name;
        author.innerHTML = book.author
        pages.innerHTML = book.pages
        status.innerHTML = book.status

        let tr = document.createElement('tr');
        tr.appendChild(name);
        tr.appendChild(author);
        tr.appendChild(pages);
        tr.appendChild(status);
        tr.appendChild(delTd);
        tr.appendChild(statTd);

        table.appendChild(tr);
    });
}

console.log(myLibrary);

displayBooks();

function submitForm() {
    console.log('submitted');
}