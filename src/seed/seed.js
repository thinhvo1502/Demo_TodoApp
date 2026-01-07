// Optional: seed sample users and todos
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/user.model");
const Todo = require("../models/todo.model");
const bcrypt = require("bcryptjs");

dotenv.config();

const seed = async () => {
  await connectDB();
  await User.deleteMany({});
  await Todo.deleteMany({});

  const passwordHash = await bcrypt.hash("password123", 10);
  const user = new User({
    name: "Demo User",
    email: "demo@example.com",
    passwordHash,
  });
  await user.save();

  const todos = [
    { title: "First demo todo", description: "Demo", owner: user._id },
    { title: "Second demo todo", description: "Demo 2", owner: user._id },
  ];

  await Todo.insertMany(todos);
  console.log("Seed done");
  process.exit(0);
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
