const mongoose = require("mongoose");

async function connectDatabase(mongoUri) {
  const conn = await mongoose.connect(mongoUri);
  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}

module.exports = connectDatabase;
