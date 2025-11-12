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


function addBookToLibrary(name, author, pages, status) {
    const book = new Book(name, author, pages, status);
    myLibrary.push(book);
}

addBookToLibrary('The Catcher in the Rye', 'J.D. Salinger', 304, 'Unread');
addBookToLibrary('Lolita', 'Vladimir Nabokov', 317, 'Unread');
addBookToLibrary('The Stand', 'Stephen King', 1152, 'Unread');
addBookToLibrary('Harry Potter and the Deathly Hallows', 'J.K. Rowling', 784, 'Unread');



function displayBooks() {

    table.innerHTML = '';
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
    const formdata = new FormData(form);
    const data = Object.fromEntries(formdata);

    console.log(data);
    addBookToLibrary(data.title, data.author, data.pages, data.status);
    closeModal();
    displayBooks();
}

function deleteBook(book) {
    let index = myLibrary.findIndex(item => item.id === book.id);
    myLibrary.splice(index, 1);
    displayBooks();
}

function changeStat(book) {
    let arraybook = myLibrary.find(item => item.id === book.id);
    if (book) {
        if (arraybook.status === 'Unread') {
            arraybook.status = 'Read';
        }
        else {
            arraybook.status = 'Unread';
        }
    }

    displayBooks();
}