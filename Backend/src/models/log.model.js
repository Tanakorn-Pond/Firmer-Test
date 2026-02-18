const mongoose = require("mongoose");

const log = new mongoose.Schema({
  timestamp:  { type: Date, required: true },
  method:     { type: String, required: true },
  endpoint:   { type: String, required: true },
  statusCode: { type: Number, required: true },
  message:    { type: String, required: true },
  timeMs:     { type: Number, required: true },
  action:     { type: String, required: true },
  userId:     { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  labnumber:  { type: [String], required: true },
});

module.exports = mongoose.model("Log", log);
