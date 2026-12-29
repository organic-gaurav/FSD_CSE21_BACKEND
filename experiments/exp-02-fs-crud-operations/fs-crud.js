/**
 * Experiment 2: Perform CRUD (Create, Read, Update, Delete) operations on files using fs module.
 */
const fs = require("fs/promises");
const path = require("path");

const dataDir = path.join(__dirname, "data");
const filePath = path.join(dataDir, "student-notes.txt");

async function runFileCrudDemo() {
  console.log("=== Experiment 2: File CRUD Operations using fs ===");

  // Ensure working directory exists
  await fs.mkdir(dataDir, { recursive: true });

  // 1. CREATE
  const initialContent = "Student: Aarav Sharma\nCourse: B.Tech CSE\nStatus: Enrolled\n";
  await fs.writeFile(filePath, initialContent, "utf8");
  console.log(`\n[CREATE] File created at: ${filePath}`);

  // 2. READ
  const createdData = await fs.readFile(filePath, "utf8");
  console.log("\n[READ] File contents after creation:");
  console.log(createdData.trim());

  // 3. UPDATE (append + modify)
  await fs.appendFile(filePath, "Semester: 3rd\n", "utf8");
  const currentContent = await fs.readFile(filePath, "utf8");
  const updatedContent = currentContent.replace("Status: Enrolled", "Status: Active");
  await fs.writeFile(filePath, updatedContent, "utf8");
  console.log("\n[UPDATE] File updated successfully.");

  // READ after update
  const readUpdatedData = await fs.readFile(filePath, "utf8");
  console.log("\n[READ] File contents after update:");
  console.log(readUpdatedData.trim());

  // 4. DELETE
  await fs.unlink(filePath);
  console.log(`\n[DELETE] File deleted: ${filePath}`);

  // Verify deletion and clean up empty demo directory
  try {
    await fs.access(filePath);
    console.log("[VERIFY] File still exists.");
  } catch {
    console.log("[VERIFY] Confirmed file no longer exists.");
  }

  await fs.rmdir(dataDir);
  console.log("[CLEANUP] Removed temporary data directory.");
}

runFileCrudDemo().catch((error) => {
  console.error("Error during file CRUD operations:", error);
  process.exitCode = 1;
});
