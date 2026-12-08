
const User = require("../models/user");

// User profile handle panna
const getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id)
            .select("-password");  // admin profile visit panna password vara kudathu

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }
        res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        next(error);
    }
};

const getAdmin = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome admin"
    });
};

module.exports = {
    getProfile,
    getAdmin
};
