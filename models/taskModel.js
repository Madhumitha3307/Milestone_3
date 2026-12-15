const mongoose = require("mongoose");

// Create Task Schema
const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Task title is required"]
        },

        description: {
            type: String
        },

        status: {
            type: String,
            enum: ["Pending", "In Progress", "Completed"],
            default: "Pending"
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High"],
            default: "Medium"
        },

        dueDate: {
            type: Date
        }
    },

    {
        timestamps: true
    }
);

// Create Task Model
const Task = mongoose.model("Task", taskSchema);

module.exports = Task;