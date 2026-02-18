require("dotenv").config();
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    // connect Database
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected");
  } catch (err) {
    console.log(err);
  }
};

module.exports = connectDB;