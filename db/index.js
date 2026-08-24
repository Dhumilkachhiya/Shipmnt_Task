const mongoose = require("mongoose");

const DB_NAME = process.env.DB_NAME || "shipmnt_task";
const DB_URL =
  process.env.DB_URL || `mongodb://127.0.0.1:27017/${DB_NAME}`;

const dbconnection = async () => {
  try {
    await mongoose.connect(DB_URL);

    console.log(`🚀 Connected to MongoDB: ${DB_NAME}`);
  } catch (err) {
    console.error("❌ MongoDB connection failed:", err.message);
    process.exit(1);
  }
};

module.exports = { dbconnection };