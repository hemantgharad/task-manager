const mongoose = require("mongoose");
const TaskSchema = new mongoose.Schema({
  title: String,
  description: String,
  assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  priority: { type: String, default: "normal" },
  status: { type: String, default: "pending" }
});
module.exports = mongoose.model("Task", TaskSchema);
