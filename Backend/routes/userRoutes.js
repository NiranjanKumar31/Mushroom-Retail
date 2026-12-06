const authmiddleware =require("../middleware/authmiddleware");
const express = require("express");
const router = express.Router();
const authrolemiddleware = require("../middleware/rolemiddleware");

const {
    registerUser,
    loginUser
} = require("../controller/usercontroller");


router.post("/register", registerUser);
router.post("/login", loginUser);

router.get("/profile",authmiddleware,(req,res)=>{
    res.status(200).json({
        success:true,
        message :"Authentication successful",
        user:req.user
    });
});

router.get(
    "/admin",
    authmiddleware,
    authrolemiddleware("admin"),
    (req,res)=>{
        res.status(200).json({
            success :true,
            message :"welcome admin"
        });
    }
);


module.exports = router;

