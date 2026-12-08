
const express = require("express");
const router = express.Router();


// register and login http request handle pannnum
const {
    registerUser,
    loginUser
} = require("../controller/authcontroller");


router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;
