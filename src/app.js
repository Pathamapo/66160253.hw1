const express = require('express');
const cors = require('cors');
const morgan = require('morgan');

const booksRoutes = require('./routes/booksRoutes');
const authorsRoutes = require('./routes/authorsRoutes');
const categoriesRoutes = require('./routes/categoriesRoutes');

const errorHandler = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/api/books', booksRoutes);
app.use('/api/authors', authorsRoutes);
app.use('/api/categories', categoriesRoutes);

// API Docs
app.get('/api/docs', (req, res) => {
  res.json({
    success: true,
    message: "Library API Documentation",
    endpoints: {
      books: "/api/books",
      authors: "/api/authors",
      categories: "/api/categories"
    }
  });
});

// Error Handling
app.use(errorHandler);

module.exports = app;
