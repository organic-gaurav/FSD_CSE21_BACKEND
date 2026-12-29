# Experiment 7: MongoDB `studentDB` Setup

## Objective
Install MongoDB locally (or use MongoDB Atlas) and create a database named `studentDB` with a collection named `students`.

## Prerequisites
- Local MongoDB Server running on `mongodb://127.0.0.1:27017` (or pass `MONGO_URI` for MongoDB Atlas).

## Option 1: Run via Node.js
```bash
npm install
npm start
```

## Option 2: Run via `mongosh`
```bash
mongosh --file setup-studentdb.mongosh.js
```
Or interactively in `mongosh`:
```javascript
use studentDB
db.createCollection("students")
show dbs
show collections
```
