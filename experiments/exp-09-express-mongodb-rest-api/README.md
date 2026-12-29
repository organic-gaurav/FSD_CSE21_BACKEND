# Experiment 9: Express & MongoDB Students REST API

## Objective
Build a REST API using Express.js and MongoDB (`studentDB.students`) supporting full student CRUD operations.

## Endpoints
| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/students` | Add a new student |
| `GET` | `/students` | Retrieve all students |
| `PUT` | `/students/:id` | Update a student by ID |
| `DELETE` | `/students/:id` | Delete a student by ID |

## How to Run
```bash
npm install
npm start
```
Server runs at `http://localhost:3009` and connects to `mongodb://127.0.0.1:27017/studentDB` (override via `PORT` and `MONGO_URI`).
