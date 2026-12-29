# Student Management REST API (Express + MongoDB)

Experiment 10: A cleanly structured MongoDB + Express.js REST API project prepared for GitHub with modular MVC separation, environment variable support, `.gitignore`, and documentation.

## Folder Structure
```text
exp-10-express-mongodb-github-project/
├── src/
│   ├── config/
│   │   └── db.js                 # MongoDB / Mongoose connection helper
│   ├── controllers/
│   │   └── studentController.js  # Request handlers for student CRUD
│   ├── middleware/
│   │   └── errorHandler.js       # 404 and centralized error middleware
│   ├── models/
│   │   └── Student.js            # Mongoose Student schema
│   ├── routes/
│   │   └── studentRoutes.js      # Express router for /students
│   └── app.js                    # Express application setup
├── .env.example                  # Sample environment variables
├── .gitignore                    # Excludes node_modules, .env, logs
├── package.json
├── README.md
└── server.js                     # Application entry point
```

## Prerequisites
- Node.js (v18+)
- MongoDB running locally on `mongodb://127.0.0.1:27017` (or a MongoDB Atlas connection string)

## Setup & Run
```bash
npm install
cp .env.example .env   # optional, defaults to PORT=3010 and mongodb://127.0.0.1:27017/studentDB
npm start
```

## API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/` | API health and endpoint index |
| `POST` | `/students` | Create a new student record |
| `GET` | `/students` | Retrieve all student records |
| `GET` | `/students/:id` | Retrieve a single student by ID |
| `PUT` | `/students/:id` | Update a student record by ID |
| `DELETE` | `/students/:id` | Delete a student record by ID |

### Sample Requests
```bash
# Create student
curl -X POST http://localhost:3010/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Ananya Roy","age":20,"course":"CSE","rollNumber":"CSE21-201"}'

# Get all students
curl http://localhost:3010/students

# Update student by ID
curl -X PUT http://localhost:3010/students/<id> \
  -H "Content-Type: application/json" \
  -d '{"age":21}'

# Delete student by ID
curl -X DELETE http://localhost:3010/students/<id>
```

## Pushing to GitHub
```bash
git status
git add .
git commit -m "Add cleanly structured Express and MongoDB student API"
git push origin main
```
