// import
const express = require("express");
const { getLogs } = require("../controllers/log.controller");

const router = express.Router();

// Route
// http://localhost:3000/api/log
// http://localhost:3000/api/log?action=filter
router.get("/log", getLogs);

// export
module.exports = router;
