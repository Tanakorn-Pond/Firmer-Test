// import
const user = require("../models/user.model");
const bcrypt = require("bcrypt");

exports.read = async (req, res) => {
  try {
    const users = await user.find();
    
    // เพิ่มบรรทัดนี้เพื่อเช็คใน Terminal (ฝั่ง Node.js)
    console.log("Found users count:", users.length); 

    res.json(users);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};