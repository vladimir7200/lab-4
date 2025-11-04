interface Book {
  name: string;
  isbn: string;
  number:number;
}

const book: Book = {
  name: "Война и мир",
  isbn: "978-5-699-12014-7",
  number: 1
};

const content = document.getElementById("content");

if (content) {
  content.textContent = `Название книги: ${book.name}, ISBN: ${book.isbn}, Nubmer: ${book.number}`;
}
