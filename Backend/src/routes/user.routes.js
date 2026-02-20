// import
const express = require("express");
const router = express.Router();
const { read } = require("../controllers/user.controller");

// Route
router.get("/user", read);

// export
module.exports = router;
