
const express = require("express");
const router = express.Router();
const authmiddleware = require("../middleware/authmiddleware");
const authrolemiddleware = require("../middleware/rolemiddleware");
const upload = require("../middleware/uploadmiddleware");


const {
    getProfile,
    getAdmin,
    uploadProfilePhoto,
    getProfilePhoto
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

router.post(
    "/upload-profile-photo",
    authmiddleware,
    upload.single("profilePhoto"),
    uploadProfilePhoto
);

router.get(
    "/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;
