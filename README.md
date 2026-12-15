# Task Management System

A REST API built using Node.js, Express.js, MongoDB and Mongoose to manage tasks.

## Features

- Create new tasks
- View all tasks
- View a single task
- Update tasks
- Delete tasks
- Filter tasks by status and priority
- Search tasks by title
- Sort tasks by creation date and due date
- View task summary
- Input validation and error handling

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Create a `.env` file:

   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/Taskmanagement

4. Start the server:

   npm run dev

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Server status |
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get task by ID |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Task summary |

## Filtering and Searching

- `/api/tasks?status=Pending`
- `/api/tasks?priority=High`
- `/api/tasks?search=assignment`

## Sorting

- `/api/tasks?sort=latest`
- `/api/tasks?sort=oldest`
- `/api/tasks?sort=dueDate`

## Task Status

- Pending
- In Progress
- Completed

## Task Priority

- Low
- Medium
- High

## Author

Madhumitha P