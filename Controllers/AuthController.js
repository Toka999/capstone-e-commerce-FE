//require usermodel
const Usermodel=require("../Models/UsersModel");

//generate tokens
const Jwt=require("jsonwebtoken");
const generateToken=(_id,role)=>{
    const newToken=Jwt.sign(
        {_id,role},
        process.env.JWT_SECRET_KEY,
        {expiresIn:process.env.JWT_EXP_DATE}
    );
    return newToken;
}

//register 
const userRegister=async(req,res)=>{
    try{
        const {email}=req.body;
        const existUser=await Usermodel.findOne({email});
        if(existUser){return res.status(400).json({Message:"Account already exist"});}
        //create new user
        const newUser= await Usermodel.create(req.body);

        //generate token
        const regToken=generateToken(newUser._id,newUser.role);

        //return status, username, email, token, id in the res to FE
        res.status(201).json(
            {
                status:"success",
                message:"User registration completed! ",
                token:regToken,
                data:{
                    id:newUser._id,
                    name:newUser.name,
                    email:newUser.email,
                    role:newUser.role
                }
            });
    }catch(err){
        console.log(err.message);
    }
    
}


const GetUser=async(req,res)=>{
    try{
       
        const existUser=await Usermodel.findById(req.params._id);
        if(!existUser){return res.status(404).json({Message:"User Not Found it must be deleted"});}

        //return status, username, email, token, id in the res to FE
        res.status(200).json(
            {
                status:"success",
                message:"User data: ",
                data:{
                    name:existUser.name,
                    email:existUser.email,
                    role:existUser.role
                }
            });
    }catch(err){
        console.log(err.message);
    }
    
}


//login
const userLogin=async(req,res)=>{
    try{
        //get email , pass from req.body
        const {email,password}=req.body;

        //get the user by email and password
        const user=await Usermodel.findOne({email}).select("+password");

        //check if stored pass is equal to looging pass by bcrypt
        if(!user)
            {
                return res.status(404).json({message:"user not found! please enter your email correctly"});
            }
        else if(!(await user.comparePasswords(password,user.password)))
            {
                return res.status(401).json({message:"Wrong password, please tryagain"});
            }

        //if equal generate token, send res with token, username ,status only to FE for safety
        else{
            const loggToken=generateToken(user._id,user.role);
            return res.status(200).json(
                {
                    message:"you are logged in",
                    status:"success",
                    data:
                    {
                        id:user._id,
                        email:user.email,
                        name:user.name,
                        token:loggToken
                    }
                }

            );
        }   
         


    }catch(err){next(err)}
}

//export module
module.exports={userRegister,userLogin,GetUser};