# Task Management System API

A RESTful Task Management API developed using Node.js, Express.js, MongoDB, and Mongoose. This project allows users to create, view, update, delete, filter, search, and manage tasks through API endpoints.

## 🚀 Live Deployment

**Live API URL:**  
https://milestone-3-335h.onrender.com

**GitHub Repository:**  
https://github.com/Madhumitha3307/Milestone_3

## 📌 Features

- Create new tasks
- Retrieve all tasks
- Retrieve a task by ID
- Update existing tasks
- Delete tasks
- Filter tasks by status
- Filter tasks by priority
- Search tasks by title
- Sort tasks by latest and oldest creation date
- Sort tasks by due date
- View task summary and statistics
- Input validation and error handling
- MongoDB Atlas database integration

## 🛠️ Technologies Used

- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JavaScript
- Postman
- Git and GitHub
- Render

## 📂 Project Structure

```text
Task Management System/
│
├── config/
│   └── db.js
│
├── models/
│   └── taskModel.js
│
├── controllers/
│   └── taskController.js
│
├── routes/
│   └── taskRoutes.js
│
├── middleware/
│   └── errorMiddleware.js
│
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Madhumitha3307/Milestone_3.git
```

### 2. Navigate to the Project Folder

```bash
cd Milestone_3
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Replace `your_mongodb_connection_string` with your MongoDB Atlas connection string.

### 5. Start the Server

For development:

```bash
npm run dev
```

For production:

```bash
npm start
```

The server will run at:

```text
http://localhost:5000
```

## 🔗 API Endpoints

Base URL:

```text
https://milestone-3-335h.onrender.com
```

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API status |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks/stats` | Get task summary |

## 🔍 Filtering, Searching and Sorting

| Feature | Endpoint |
|---|---|
| Filter by status | `/api/tasks?status=Pending` |
| Filter by priority | `/api/tasks?priority=High` |
| Search by title | `/api/tasks?search=assignment` |
| Sort latest first | `/api/tasks?sort=latest` |
| Sort oldest first | `/api/tasks?sort=oldest` |
| Sort by due date | `/api/tasks?sort=dueDate` |

## 📝 Sample Task JSON

Use this JSON body when creating a task through Postman:

```json
{
  "title": "Complete Project Report",
  "description": "Prepare the Milestone 3 project report",
  "status": "Pending",
  "priority": "High",
  "dueDate": "2026-12-28"
}
```

## 📊 Task Status Values

- Pending
- In Progress
- Completed

## ⚡ Task Priority Values

- Low
- Medium
- High

## 🧪 API Testing

The API was tested using Postman.

Testing includes:

- Creating tasks
- Retrieving tasks
- Updating tasks
- Deleting tasks
- Filtering and searching tasks
- Sorting tasks
- Task summary
- Invalid input validation
- Error handling

## ☁️ Deployment

The application is deployed using Render.

MongoDB Atlas is used as the cloud database.

**Live API:**  
https://milestone-3-335h.onrender.com

Note: The free Render instance may take some time to respond after a period of inactivity.

## 🔐 Environment Variables

The following environment variables are required:

| Variable | Description |
|---|---|
| `PORT` | Server port |
| `MONGO_URI` | MongoDB connection string |

Sensitive environment variables are stored separately and are not committed to GitHub.

## 🤖 AI Usage

AI tools were used as learning and development assistants to understand concepts, troubleshoot errors, improve code, and prepare project documentation.

The project implementation and testing were carried out as part of the Milestone 3 learning process.

## 👩‍💻 Author

**Madhumitha P**

Prathyusha Engineering College  
Department of Computer Science and Engineering – Artificial Intelligence and Machine Learning

---

⭐ Thank you for visiting the Task Management System API project!