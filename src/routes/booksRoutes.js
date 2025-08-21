const express = require('express');
const router = express.Router();
const booksController = require('../controllers/booksController');
const { validateBook } = require('../middleware/validate');

router.get('/', booksController.getAll);
router.get('/:id', booksController.getById);
router.post('/', booksController.create);
router.put('/:id', booksController.update);
router.delete('/:id', booksController.delete);

module.exports = router;
