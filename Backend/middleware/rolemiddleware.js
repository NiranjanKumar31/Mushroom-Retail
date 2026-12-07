//authrolemiddleware("admin", "staff") next allowedRoles = ["admin", "staff"]
// represent pannunum

const authrolemiddleware = (...allowedRoles)=>{
    return(req,res,next)=>{
        if(!req.user){
            return res.status(401).json({
                success:false,
                message:"authentication required"
            });
        }
        // user role check panna 
        // allowedRoles = ["admin"]
        //req.user.role = "customer"
        //["admin"].includes("customer");          

        if(!allowedRoles.includes(req.user.role)){
            return res.status(403).json({
                success:false,
                message :"You are not allowed"
            });
        }
         next();


    };

};
module.exports =authrolemiddleware;