# Experiment 2: File CRUD Operations using `fs` Module

## Objective
Perform Create, Read, Update, and Delete (CRUD) operations on files using Node.js's built-in `fs` module (`fs/promises`).

## Operations Demonstrated
1. **Create**: `fs.writeFile()` creates `data/student-notes.txt`.
2. **Read**: `fs.readFile()` reads and displays the file contents.
3. **Update**: `fs.appendFile()` and `fs.writeFile()` modify the file contents, followed by another read to verify.
4. **Delete**: `fs.unlink()` deletes the file and `fs.access()` verifies removal.

## How to Run
```bash
npm start
# or
node fs-crud.js
```
