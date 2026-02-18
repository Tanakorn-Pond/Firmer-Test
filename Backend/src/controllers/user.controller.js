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

exports.create = async (req, res) => {
  try {
    const { username, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await user.create({
      ...req.body,        
      password: hashedPassword,
      isActive: true,
      isDel: false,
    });

    res.status(201).json(newUser);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.update = async (req, res) => {
  try {
    const updatedUser = await user.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(updatedUser);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

exports.remove = async (req, res) => {
  try {
    await user.findByIdAndUpdate(req.params.id, {
      isDel: true,
    });

    res.json({ message: "User deleted (soft delete)" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};
