import { books } from "./books.js";

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

const book = books.find(b => b.id === Number(id));

const form = document.querySelector<HTMLFormElement>("#book-form")!;
const back = document.querySelector<HTMLAnchorElement>("#back")!;
const pageTitle = document.getElementById("page-title")!;

const titleInput = document.querySelector<HTMLInputElement>("#title")!;
const authorInput = document.querySelector<HTMLInputElement>("#author")!;
const genreInput = document.querySelector<HTMLSelectElement>("#genre")!;
const coverInput = document.querySelector<HTMLInputElement>("#cover")!;
const descriptionInput = document.querySelector<HTMLTextAreaElement>("#description")!;

if (book) {
    pageTitle.textContent = "Edit book";

    titleInput.value = book.title;
    authorInput.value = book.author;
    genreInput.value = book.genre;
    coverInput.value = book.cover;
    descriptionInput.value = book.description;

    back.href = `book-details.html?id=${book.id}`;
} else {
    pageTitle.textContent = "Create a book";
    back.href = "index.html";

    if (id !== null) {
        console.error("Book not found. ID:", id);
    }
}

form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = {
        title: titleInput.value.trim(),
        author: authorInput.value.trim(),
        genre: genreInput.value,
        cover: coverInput.value.trim(),
        description: descriptionInput.value.trim()
    };

    if (
        !data.title ||
        !data.author ||
        !data.genre ||
        !data.cover ||
        !data.description
    ) {
        alert("Please fill in all fields correctly.");
        return;
    }

    window.location.href = back.href;
});