const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.json());

let books = [
  { id: 1, title: "Wings of Fire", author: "A.P.J. Abdul Kalam", price: 500 },
  { id: 2, title: "The Alchemist", author: "Paulo Coelho", price: 300 },
];

app.get("/", (req, res) => {
  res.send("server is runinng");
});

app.get("/books", (req, res) => {
  res.json(books);
});

app.post("/books", (req, res) => {
  const { title, author, price } = req.body;

  if (!title || !author || !price) {
    return res.status(400).json({ message: "Please provide title, author, and price." });
  }

  const newBook = {
    id: books.length + 1,
    title,
    author,
    price,
  };

  books.push(newBook);
  res.status(201).json({ message: "Book added successfully!", book: newBook });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
