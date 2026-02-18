// import
const express = require("express");
const router = express.Router();
const {
  read,
  create,
  update,
  remove,
} = require("../controllers/user.controller");

// Route
router.get("/user", read);
router.post("/user", create);
router.put("/user", update);
router.delete("/user", remove);

// export
module.exports = router;
