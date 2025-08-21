const { v4: uuidv4 } = require('uuid');
const Author = require('../models/authorsModel');

// GET all authors
exports.getAll = (req, res) => {
  const authors = Author.readData();
  res.json({
    success: true,
    message: "Authors retrieved successfully",
    data: authors,
    count: authors.length
  });
};

// GET author by ID
exports.getById = (req, res) => {
  const authors = Author.readData();
  const author = authors.find(a => a.id === req.params.id);

  if (!author) {
    return res.status(404).json({
      success: false,
      message: "Author not found",
      error: { code: "NOT_FOUND", details: `Author with ID '${req.params.id}' does not exist` }
    });
  }

  res.json({ success: true, data: author });
};

// CREATE author
exports.create = (req, res) => {
  const { name, birthYear, nationality, biography } = req.body;
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
      error: { code: "BAD_REQUEST", details: "name is required" }
    });
  }

  const authors = Author.readData();
  const newAuthor = {
    id: `author-${uuidv4()}`,
    name,
    birthYear: birthYear || null,
    nationality: nationality || "",
    biography: biography || "",
    createdAt: new Date().toISOString()
  };

  authors.push(newAuthor);
  Author.writeData(authors);

  res.status(201).json({ success: true, message: "Author created", data: newAuthor });
};

// UPDATE author
exports.update = (req, res) => {
  const authors = Author.readData();
  const index = authors.findIndex(a => a.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Author not found" });
  }

  authors[index] = { ...authors[index], ...req.body };
  Author.writeData(authors);

  res.json({ success: true, message: "Author updated", data: authors[index] });
};

// DELETE author
exports.delete = (req, res) => {
  const authors = Author.readData();
  const index = authors.findIndex(a => a.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Author not found" });
  }

  const deleted = authors.splice(index, 1);
  Author.writeData(authors);

  res.json({ success: true, message: "Author deleted", data: deleted[0] });
};
