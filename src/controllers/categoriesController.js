const { v4: uuidv4 } = require('uuid');
const Category = require('../models/categoriesModel');

// GET all categories
exports.getAll = (req, res) => {
  const categories = Category.readData();
  res.json({
    success: true,
    message: "Categories retrieved successfully",
    data: categories,
    count: categories.length
  });
};

// GET category by ID
exports.getById = (req, res) => {
  const categories = Category.readData();
  const category = categories.find(c => c.id === req.params.id);

  if (!category) {
    return res.status(404).json({
      success: false,
      message: "Category not found",
      error: { code: "NOT_FOUND", details: `Category with ID '${req.params.id}' does not exist` }
    });
  }

  res.json({ success: true, data: category });
};

// CREATE category
exports.create = (req, res) => {
  const { name, description } = req.body;
  if (!name) {
    return res.status(400).json({
      success: false,
      message: "Missing required fields",
      error: { code: "BAD_REQUEST", details: "name is required" }
    });
  }

  const categories = Category.readData();
  const newCategory = {
    id: `category-${uuidv4()}`,
    name,
    description: description || "",
    createdAt: new Date().toISOString()
  };

  categories.push(newCategory);
  Category.writeData(categories);

  res.status(201).json({ success: true, message: "Category created", data: newCategory });
};

// UPDATE category
exports.update = (req, res) => {
  const categories = Category.readData();
  const index = categories.findIndex(c => c.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Category not found" });
  }

  categories[index] = { ...categories[index], ...req.body };
  Category.writeData(categories);

  res.json({ success: true, message: "Category updated", data: categories[index] });
};

// DELETE category
exports.delete = (req, res) => {
  const categories = Category.readData();
  const index = categories.findIndex(c => c.id === req.params.id);

  if (index === -1) {
    return res.status(404).json({ success: false, message: "Category not found" });
  }

  const deleted = categories.splice(index, 1);
  Category.writeData(categories);

  res.json({ success: true, message: "Category deleted", data: deleted[0] });
};
