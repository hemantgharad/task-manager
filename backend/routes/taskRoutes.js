const express = require("express");
const Task = require("../models/Task");
const router = express.Router();

router.post("/assign", async (req, res) => {
  try {
    const task = new Task({ title: req.body.title, description: req.body.description, assignedTo: req.body.assignedTo, priority: req.body.priority || "normal" });
    await task.save();
    res.json({ message: "Task assigned successfully" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.get("/mytasks/:userId", async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.params.userId });
  res.json(tasks);
});

router.put("/update/:taskId", async (req, res) => {
  try {
    const task = await Task.findById(req.params.taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });
    task.status = req.body.status || task.status;
    await task.save();
    res.json({ message: "Task updated successfully" });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
