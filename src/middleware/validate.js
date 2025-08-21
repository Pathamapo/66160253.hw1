// สำหรับ Books
function validateBook(req, res, next) {
  const { title, authorId, categoryId } = req.body;
  if (!title || !authorId || !categoryId) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
      error: { code: "BAD_REQUEST", details: "title, authorId, categoryId are required" }
    });
  }
  next();
}

// สำหรับ Authors
function validateAuthor(req, res, next) {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
      error: { code: "BAD_REQUEST", details: "name is required" }
    });
  }
  next();
}

// สำหรับ Categories
function validateCategory(req, res, next) {
  const { name } = req.body;
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
      error: { code: "BAD_REQUEST", details: "name is required" }
    });
  }
  next();
}

module.exports = { validateBook, validateAuthor, validateCategory };
