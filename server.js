const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

let books = [
  { id: 1, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", price: 1200 },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho", price: 800 },
];

app.get("/", (req, res) => {
  res.send("Welcome to the Book Management API!");
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const { title, author, price } = req.body;
  if (!title || !author || !price) {
    return res.status(400).json({ error: "All fields (title, author, price) are required." });
  }
  const newBook = { id: books.length + 1, title, author, price };
  books.push(newBook);
  res.status(201).json({ message: "Book added successfully!", book: newBook });
});

app.listen(3000, () => {
  console.log("Server is running on http://localhost:3000");
});
