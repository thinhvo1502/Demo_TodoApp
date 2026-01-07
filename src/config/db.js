const mongoose = require("mongoose");
// require("dotenv").config();
const connectDB = async () => {
  const uri =
    process.env.MONGODB_URI ||
    "mongodb+srv://thinhvo1504_db_user:dcqNyqvD3qw4Pi3N@cluster0.gmtdgaz.mongodb.net/?appName=Cluster0";
  try {
    await mongoose.connect(uri, {
      // mongoose 7 uses defaults; options kept for older compatibility
    });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("MongoDB connection error", err);
    process.exit(1);
  }
};

module.exports = connectDB;
