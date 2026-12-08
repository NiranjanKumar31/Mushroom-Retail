
const express = require("express");
const router = express.Router();


// register and login http request handle pannnum
const {
    registerUser,
    loginUser
} = require("../controller/authcontroller");
const ratelimitmiddleware = require("../middleware/ratelimitmiddleware");



router.post("/register",ratelimitmiddleware, registerUser);
router.post("/login",ratelimitmiddleware, loginUser);

module.exports = router;
