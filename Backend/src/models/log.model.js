const mongoose = require("mongoose");

const log = new mongoose.Schema({
  timestamp:    { type: Date, required: true },
  request: 
  {
    method:     { type: String, required: true },
    endpoint:   { type: String, required: true },
  },
  response: 
  {
    statusCode: { type: String, required: true },
    message:    { type: String, required: true },
    timeMs:     { type: Number, required: true },
  },
  action: 
  {
    type: String,
    enum: [
      "labOrder",
      "labResult",
      "receive",
      "accept",
      "approve",
      "reapprove",
      "unapprove",
      "unreceive",
      "rerun",
      "save",
      "listTransactions",
      "getTransaction",
      "analyzerResult",
      "analyzerRequest",
    ],
    required: true,
  },
  userId:      { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  labnumber:   { type: [String], required: true },
});

module.exports = mongoose.model("Log", log);
