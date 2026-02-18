const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username:  { type: String, required: true, unique: true, trim: true },
    password:  { type: String, required: true, select: false },
    code:      { type: String, required: true, unique: true },
    prefix:    { type: String, required: true, trim: true },
    firstname: { type: String, required: true, trim: true },
    lastname:  { type: String, required: true, trim: true },
    isActive:  { type: Boolean, default: true },
    isDel:     { type: Boolean, default: false },
    level:     { type: String, enum: ["admin", "user"], default: "user" },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);
