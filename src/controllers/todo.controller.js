const Todo = require("../models/todo.model");

// Create todo
exports.createTodo = async (req, res) => {
  try {
    const { title, description, owner } = req.body;
    if (!title) return res.status(400).json({ message: "Title is required" });

    const todo = new Todo({ title, description, owner });
    await todo.save();
    res.status(201).json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all todos (optionally filter by owner)
exports.getTodos = async (req, res) => {
  try {
    const { owner } = req.query;
    const filter = owner ? { owner } : {};
    const todos = await Todo.find(filter).populate("owner", "name email");
    res.json(todos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
// Get todo by id
exports.getTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findById(id).populate("owner", "name email");
    if (!todo) return res.status(404).json({ message: "Not found" });
    res.json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update todo
exports.updateTodo = async (req, res) => {
  try {
    console.log("req.body", req.body);
    const { id } = req.params;
    const updates = req.body || {};
    console.log("update", updates);
    updates.updatedAt = Date.now();
    const todo = await Todo.findByIdAndUpdate(id, updates, {
      new: true,
    }).populate("owner", "name email");
    if (!todo) return res.status(404).json({ message: "Not found" });
    res.json(todo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete todo
exports.deleteTodo = async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.findByIdAndDelete(id);
    if (!todo) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};
