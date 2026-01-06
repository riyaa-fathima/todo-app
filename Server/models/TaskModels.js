const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ["Work", "Personal", "Urgent"], required: true },
  isCompleted: { type: Boolean, default: false }
});

module.exports = mongoose.model("Task",TaskSchema);