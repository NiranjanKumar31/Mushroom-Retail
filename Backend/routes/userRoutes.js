
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser
} = require("../usercontrollers/usercontrollers");


router.post("/register", registerUser);


router.post("/login", loginUser);

module.exports = router;
