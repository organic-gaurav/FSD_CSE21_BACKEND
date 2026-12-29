/**
 * Experiment 7: Connect to local MongoDB (or Atlas via MONGO_URI) and create
 * the "studentDB" database with a "students" collection.
 */
const { MongoClient } = require("mongodb");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = "studentDB";
const COLLECTION_NAME = "students";

async function setupStudentDatabase() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log(`Connected to MongoDB at ${MONGO_URI}`);

    const db = client.db(DB_NAME);

    // Check whether the "students" collection already exists
    const existing = await db.listCollections({ name: COLLECTION_NAME }).toArray();
    if (existing.length === 0) {
      await db.createCollection(COLLECTION_NAME);
      console.log(`Created collection "${COLLECTION_NAME}" in database "${DB_NAME}".`);
    } else {
      console.log(`Collection "${COLLECTION_NAME}" already exists in database "${DB_NAME}".`);
    }

    const collections = await db.listCollections().toArray();
    console.log(
      `Collections in ${DB_NAME}:`,
      collections.map((c) => c.name)
    );

    const adminDb = client.db().admin();
    const { databases } = await adminDb.listDatabases();
    console.log(
      "Databases on server:",
      databases.map((d) => d.name)
    );
  } finally {
    await client.close();
    console.log("MongoDB connection closed.");
  }
}

setupStudentDatabase().catch((error) => {
  console.error("Failed to set up studentDB:", error.message);
  process.exitCode = 1;
});
