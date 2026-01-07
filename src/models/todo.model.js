const mongoose = require("mongoose");
const { v4: uuidv4 } = require("uuid");

const TodoSchema = new mongoose.Schema({
  _id: { type: String, default: () => uuidv4() },
  title: { type: String, required: true },
  description: { type: String },
  completed: { type: Boolean, default: false },
  owner: { type: String, ref: "User" }, // reference to users collection
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date },
});

// TodoSchema.pre("save", function () {
//   this.updatedAt = Date.now();
// });

module.exports = mongoose.model("Todo", TodoSchema);
