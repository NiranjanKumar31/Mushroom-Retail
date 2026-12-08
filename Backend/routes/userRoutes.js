
const express = require("express");
const router = express.Router();
const authmiddleware = require("../middleware/authmiddleware");
const authrolemiddleware = require("../middleware/rolemiddleware");

const {
    getProfile,
    getAdmin
} = require("../controller/usercontroller");

router.get(
    "/profile",
    authmiddleware,
    getProfile
);

router.get(
    "/admin",
    authmiddleware,
    authrolemiddleware("admin"),
    getAdmin
);

module.exports = router;
