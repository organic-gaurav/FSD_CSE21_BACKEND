// Experiment 7 (mongosh script): Create database "studentDB" with collection "students"
// Run with: mongosh --file setup-studentdb.mongosh.js

use("studentDB");

if (!db.getCollectionNames().includes("students")) {
  db.createCollection("students");
  print("Created collection 'students' in 'studentDB'.");
} else {
  print("Collection 'students' already exists in 'studentDB'.");
}

print("Collections in studentDB:");
printjson(db.getCollectionNames());
