import { books } from "./books.js";

const container = document.getElementById("books");
const details = document.getElementById("book-details");

const currentId = new URLSearchParams(window.location.search).get("id");



function load() {
    if (container) {
        container.innerHTML = "";

        books.forEach(book => {
            if (book.show) {
                container.innerHTML += `
                    <a href="book-details.html?id=${book.id}" class="book">
                        <img class="book-cover" src="${book.cover}" alt="${book.title}">
                        <p class="book-title">${book.title}</p>
                    </a>
                `;
            }
        });
    }
}

load();

const category = document.querySelector<HTMLSelectElement>("#category");
const authorCategory = document.querySelector<HTMLSelectElement>("#author-cat");
const apply = document.querySelector<HTMLButtonElement>("#apply");

apply?.addEventListener("click", () => {
    const genre = category?.value;
    const authorCat = authorCategory?.value;

    books.forEach(book => {
        book.show = (genre === "All" || book.genre === genre) && (authorCat === "All" || book.author === authorCat);
    });

    load();
});


if(details){
    const params = new URLSearchParams(window.location.search);
    const id = Number(params.get("id"));

    const book = books.find(b => b.id === id);

    if (book) {
        details.innerHTML = `
            <img class="details-cover" src="${book.cover}" alt="${book.title}">

            <div class="book-information">
                <div>
                    <div class="title-author">
                        <h1 style="margin-bottom:0;">${book.title}</h1>
                        <h2>${book.author}</h2>
                    </div>

                    <div>
                        <p>${book.description}</p>
                    </div>

                    <div class="same-line-text">
                        <h4>Available copies: ${book.availableCount}</h4>
                    </div>
                </div>
                
                <a id="edit"><button>Edit</button></a>
            </div>

        `;
        
        const editLink = document.querySelector<HTMLAnchorElement>("#edit");

        if (editLink && currentId !== null) {
            editLink.href = `create-edit.html?id=${currentId}`;
        }
    } else {
        details.innerHTML = "<h1>Book not found.</h1>";
    }
}