const { v4: uuidv4 } = require('uuid');
const Book = require('../models/booksModel');

// GET all books + filter
exports.getAll = (req, res) => {
  let books = Book.readData();
  const { author, category } = req.query;

  if (author) books = books.filter(b => b.authorId === author);
  if (category) books = books.filter(b => b.categoryId === category);

  res.json({
    success: true,
    message: "Books retrieved successfully",
    data: books,
    count: books.length
  });
};

// GET book by ID
exports.getById = (req, res) => {
  const books = Book.readData();
  const book = books.find(b => b.id === req.params.id);

  if (!book) {
    return res.status(404).json({
      success: false,
      message: "Book not found",
      error: { code: "NOT_FOUND", details: `Book with ID '${req.params.id}' does not exist` }
    });
  }

  res.json({ success: true, data: book });
};

// CREATE book
exports.create = (req, res) => {
  const { title, authorId, categoryId, isbn, publishedYear, availableCopies, totalCopies } = req.body;
  if (!title || !authorId || !categoryId) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
      error: { code: "BAD_REQUEST", details: "title, authorId, categoryId are required" }
    });
  }

  const books = Book.readData();
  const newBook = {
    id: `book-${uuidv4()}`,
    title,
    authorId,
    categoryId,
    isbn: isbn || "",
    publishedYear: publishedYear || null,
    availableCopies: availableCopies || 0,
    totalCopies: totalCopies || 0,
    createdAt: new Date().toISOString()
  };

  books.push(newBook);
  Book.writeData(books);

  res.status(201).json({ success: true, message: "Book created", data: newBook });
};

// UPDATE book
exports.update = (req, res) => {
  const books = Book.readData();
  const index = books.findIndex(b => b.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }

  books[index] = { ...books[index], ...req.body };
  Book.writeData(books);

  res.json({ success: true, message: "Book updated", data: books[index] });
};

// DELETE book
exports.delete = (req, res) => {
  const books = Book.readData();
  const index = books.findIndex(b => b.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Book not found" });
  }

  const deleted = books.splice(index, 1);
  Book.writeData(books);

  res.json({ success: true, message: "Book deleted", data: deleted[0] });
};
