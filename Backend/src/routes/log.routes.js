// import
const express = require("express");
const log = require("../models/log.model");
const { read, create, update, remove } = require("../controllers/log.controller");

const router = express.Router();

// Route
router.get("/log", read);
router.post("/log", create);
router.put("/log", update);
router.delete("/log", remove);

// export
module.exports = router;
