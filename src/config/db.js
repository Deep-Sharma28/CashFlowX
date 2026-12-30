const mongoose = require("mongoose");

async function connectDB() {

  try {

    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to Database");

  } catch (err) {

    console.log("Database connection error:", err);
    process.exit(1);
    
  }
}

module.exports = connectDB;
