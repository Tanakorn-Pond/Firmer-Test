// import
const user = require("../models/user.model");
const bcrypt = require("bcrypt");

exports.read = async (req, res) => {
  try {
    const users = await user.find({ isDel: false });

    res.json(users);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};