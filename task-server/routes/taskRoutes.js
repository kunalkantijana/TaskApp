const express = require("express");
const Task = require("../models/Task");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Get tasks with pagination
router.get("/", auth, async (req, res) => {
    const { page = 1, limit = 5 } = req.query;
    const tasks = await Task.find({ user: req.user.id })
        .skip((page - 1) * limit)
        .limit(parseInt(limit));
    res.json(tasks);
});

// Add task
router.post("/", auth, async (req, res) => {
    const { title, description } = req.body;
    const task = new Task({ title, description, user: req.user.id });
    await task.save();
    res.json(task);
});

// Update task
router.put("/:id", auth, async (req, res) => {
    const task = await Task.findOneAndUpdate(
        { _id: req.params.id, user: req.user.id },
        req.body,
        { new: true }
    );
    res.json(task);
});

// Delete task
router.delete("/:id", auth, async (req, res) => {
    await Task.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    res.json({ msg: "Task deleted" });
});

module.exports = router;
