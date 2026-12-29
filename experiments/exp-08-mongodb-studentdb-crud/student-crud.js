/**
 * Experiment 8: Perform CRUD operations on studentDB.students collection:
 * 1. Insert 5 student records
 * 2. Find all students older than 20
 * 3. Update a student's age using $set
 * 4. Delete one student
 */
const { MongoClient } = require("mongodb");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "studentDB";
const COLLECTION_NAME = "students";

const sampleStudents = [
  { rollNumber: "CSE21-101", name: "Aarav Sharma", age: 19, course: "CSE", email: "aarav@example.edu" },
  { rollNumber: "CSE21-102", name: "Diya Verma", age: 20, course: "CSE", email: "diya@example.edu" },
  { rollNumber: "CSE21-103", name: "Kabir Patel", age: 21, course: "IT", email: "kabir@example.edu" },
  { rollNumber: "CSE21-104", name: "Meera Nair", age: 22, course: "CSE", email: "meera@example.edu" },
  { rollNumber: "CSE21-105", name: "Rohan Das", age: 23, course: "ECE", email: "rohan@example.edu" },
];

async function runStudentCrud() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log(`Connected to MongoDB (${DB_NAME}.${COLLECTION_NAME})`);

    const students = client.db(DB_NAME).collection(COLLECTION_NAME);

    // Keep demo idempotent by clearing any matching sample rollNumbers before inserting
    const sampleRollNumbers = sampleStudents.map((s) => s.rollNumber);
    await students.deleteMany({ rollNumber: { $in: sampleRollNumbers } });

    // 1. Insert 5 student records
    const insertResult = await students.insertMany(sampleStudents);
    console.log(`\n[1. INSERT] Inserted ${insertResult.insertedCount} student records.`);

    // 2. Find all students older than 20
    const olderThan20 = await students.find({ age: { $gt: 20 } }).toArray();
    console.log("\n[2. FIND] Students older than 20 (age > 20):");
    console.table(olderThan20.map(({ rollNumber, name, age, course }) => ({ rollNumber, name, age, course })));

    // 3. Update a student's age using $set
    const updateResult = await students.updateOne(
      { rollNumber: "CSE21-102" },
      { $set: { age: 21 } }
    );
    console.log(
      `\n[3. UPDATE] Updated Diya Verma's age using $set (matched: ${updateResult.matchedCount}, modified: ${updateResult.modifiedCount}).`
    );
    const updatedStudent = await students.findOne({ rollNumber: "CSE21-102" });
    console.log("Updated record:", updatedStudent);

    // 4. Delete one student
    const deleteResult = await students.deleteOne({ rollNumber: "CSE21-105" });
    console.log(`\n[4. DELETE] Deleted Rohan Das (deletedCount: ${deleteResult.deletedCount}).`);

    const remaining = await students.find({ rollNumber: { $in: sampleRollNumbers } }).toArray();
    console.log("\n[FINAL STATE] Remaining experiment records:");
    console.table(remaining.map(({ rollNumber, name, age, course }) => ({ rollNumber, name, age, course })));
  } finally {
    await client.close();
    console.log("\nMongoDB connection closed.");
  }
}

runStudentCrud().catch((error) => {
  console.error("Experiment 8 failed:", error.message);
  process.exitCode = 1;
});
