// Experiment 8 (mongosh script): Operations on studentDB.students collection
// Run with: mongosh --file student-crud.mongosh.js

use("studentDB");

// Clean previous sample records if re-running
db.students.deleteMany({
  rollNumber: { $in: ["CSE21-101", "CSE21-102", "CSE21-103", "CSE21-104", "CSE21-105"] }
});

// 1. Insert 5 student records
db.students.insertMany([
  { rollNumber: "CSE21-101", name: "Aarav Sharma", age: 19, course: "CSE", email: "aarav@example.edu" },
  { rollNumber: "CSE21-102", name: "Diya Verma", age: 20, course: "CSE", email: "diya@example.edu" },
  { rollNumber: "CSE21-103", name: "Kabir Patel", age: 21, course: "IT", email: "kabir@example.edu" },
  { rollNumber: "CSE21-104", name: "Meera Nair", age: 22, course: "CSE", email: "meera@example.edu" },
  { rollNumber: "CSE21-105", name: "Rohan Das", age: 23, course: "ECE", email: "rohan@example.edu" }
]);

// 2. Find all students older than 20
print("--- Students older than 20 ---");
printjson(db.students.find({ age: { $gt: 20 } }).toArray());

// 3. Update a student's age using $set
print("--- Updating Diya Verma's age to 21 using $set ---");
printjson(db.students.updateOne({ rollNumber: "CSE21-102" }, { $set: { age: 21 } }));

// 4. Delete one student
print("--- Deleting Rohan Das ---");
printjson(db.students.deleteOne({ rollNumber: "CSE21-105" }));

print("--- Remaining students ---");
printjson(db.students.find().toArray());
