// import
require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");

const app = express();

// กำหนดตัวแปรเชื่อมต่อ Database
const PORT = process.env.MONGODB_URI || 3000;
const MONGODB_URI = process.env.MONGODB_URI;

mongoose
  .connect(MONGODB_URI)
  .then(() => {
    console.log("Database connected");

    app.listen(PORT, () => {
      console.log(`Server is running is on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log(err);
  });
