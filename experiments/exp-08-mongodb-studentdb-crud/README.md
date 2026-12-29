# Experiment 8: MongoDB CRUD Operations on `studentDB.students`

## Objective
Perform the following operations on `studentDB.students`:
1. Insert 5 student records
2. Find all students older than 20 (`{ age: { $gt: 20 } }`)
3. Update a student's age using `$set`
4. Delete one student

## Option 1: Run via Node.js
```bash
npm install
npm start
```

## Option 2: Run via `mongosh`
```bash
mongosh --file student-crud.mongosh.js
```
