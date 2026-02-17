const mongoose = require("mongoose");

const user = new mongoose.Schema({
  username: { type: String, required: ture, unique: ture, trim: ture },
  password: { type: String, required: ture },
  code: { type: String, required: ture, unique: ture },
  prefix: { type: String, required: ture },
  firstname: { type: String, required: ture },
  lastname: { type: String, required: ture },
  isActive: { type: Boolean, required: ture, default: ture },
  isDel: { type: Boolean, required: ture, default: false },
  level: { type: String, required: ture },
});

module.exports = mongoose.model("User", user);
