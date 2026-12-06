const jwt =require("jsonwebtoken");
const  authmiddleware =(req,res,next)=>{
    try{
        // authorization header check pannunum

        const authheader =req.headers.authorization;

        //token exist nu check panna
        if(!authheader || !authheader.startsWith("Bearer ")){
            return res.status(401).json({
                success :false,
                message: "Access denied.No token provided"
            });
        }

        //example bearer 123qwe we need 123qwew

        const token =authheader.split(" ")[1];


        const decoded =jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user =decoded;
        next();
    
    }catch(error){
        return res.status(401).json({
            success:false,
            message:"Invalid or expiry token"
        });
    }
};
module. exports =authmiddleware;