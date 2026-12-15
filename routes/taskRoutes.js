const express = require("express");
const router = express.Router();

const {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    deleteTask,
    getTaskStats
} = require("../controllers/taskController");

// POST - Create a task
router.post("/", createTask);

// GET - View all tasks
router.get("/", getAllTasks);

// GET - Task summary
router.get("/stats", getTaskStats);

// GET - View a single task
router.get("/:id", getTaskById);

// PATCH - Update a task
router.patch("/:id", updateTask);

// DELETE - Delete a task
router.delete("/:id", deleteTask);

module.exports = router;