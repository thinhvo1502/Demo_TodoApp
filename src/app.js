// Entry point
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

dotenv.config();
const app = express();
const PORT = process.env.PORT || 3000;

// Connect DB
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

// Routes
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/todos", require("./routes/todo.routes"));

// Health
app.get("/", (req, res) => res.json({ message: "Todo API is running" }));

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
