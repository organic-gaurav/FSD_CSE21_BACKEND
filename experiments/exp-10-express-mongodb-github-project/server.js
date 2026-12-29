require("dotenv").config();
const app = require("./src/app");
const connectDatabase = require("./src/config/db");

const PORT = process.env.PORT || 3010;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/studentDB";

async function start() {
  try {
    await connectDatabase(MONGO_URI);
    app.listen(PORT, () => {
      console.log(`Server listening at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

start();
