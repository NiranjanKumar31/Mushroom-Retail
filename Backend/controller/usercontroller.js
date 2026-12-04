const registerUser =(req,res)=>{
    res.status(200).json({
        message:"user registration is working "
    });
};

const loginUser =(req,res)=>{
    res.status(200).json({
        message:"User login route working"
    });
};

module.exports ={
    registerUser,
    loginUser
};