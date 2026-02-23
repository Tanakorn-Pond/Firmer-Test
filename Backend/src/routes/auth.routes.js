// import
const express = require("express");
const { login } = require("../controllers/auth.controller");
const router = express.Router();


// Route
// http://localhost:3000/api/auth
router.get("/auth", (req, res) => {
    res.send('Hello Login')
});

router.post("/login", login);

// export
module.exports = router;
