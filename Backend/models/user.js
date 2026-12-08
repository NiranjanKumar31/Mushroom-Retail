const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: {
        type: String,
        unique: true,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        min: 16,
        required: true
    },
    role: {
        type: String,
        default: "customer",
        enum: ["admin", "staff", "customer"]
    },
    profilePhotoKey:{
        type: String,
        default: null
    }
});

module.exports = mongoose.model("User", userSchema);