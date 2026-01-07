// index.js
const express = require("express");
const app = express();

// Khai báo cổng chạy server
const PORT = 3000;

// Middleware đọc JSON
app.use(express.json());

// Route test
app.get("/", (req, res) => {
  res.send("Hello ExpressJS!");
});

// Khởi động server
app.listen(PORT, () => {
  console.log(`Server đang chạy tại http://localhost:${PORT}`);
});
