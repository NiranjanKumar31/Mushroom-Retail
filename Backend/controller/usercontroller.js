const User = require("../models/user");
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken");

//Register user ku
const registerUser = async (req,res)=>{
    try{
        const {name,email,password,age} =req.body;

        if(!name || !email || !password|| age===undefined){
            return res.status(400).json({
                success:false,
                message: "All fields are required"
            });
        }

        //password check pannum already iruka nu 

        const existingUser=await User.findOne({email});
        if(existingUser){
            return res.status(409).json({
                success: false,
                message: "Email already registered"
            });
        }

        const hashedPassword =await bcrypt.hash(password,10);

        //NewUser Ku 
        const newUser =new User({
            name,
            email,
            password: hashedPassword,
            age
        });
        // user save pannanum in mongodb
        await newUser.save();

        res.status(201).json({
            success: true,
            message: "user registered successfully"
        });
    } catch(error){
        res.status(500).json({
            success: false,
            message:error.message
        });
    }
 
};


//user LoginKu
const loginUser =async (req,res)=>{
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(400).json({
                success:false,
                message : "Email and password needed"
            });
        }

        //user ra mongodb la check panna
        const user =await User.findOne({email});
        
        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }
        // password convert to hashpassword panni tu check pannanum
        const isPasswordValid =await bcrypt.compare(
            password,
            user.password
        );

        if(!isPasswordValid){
            return res.status(401).json({
                success:false,
                message:"Invalid email or password"
            });
        }

        // token generate pannurom
        const token =jwt.sign(
            {
                id : user._id,
                role :user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        //successful login reponse send panna
        res.status(200).json({
            success :true,
            message :"Login successful",
            token,
            user: {
                id :user._id,
                name: user.name,
                email:user.email,
                age:user.age,
                role:user.role
            }
        });

    }catch(error){
        res.status(500).json({
            success:false,
            message:error.message
        });
    }
};




module.exports ={
    registerUser,
    loginUser
};