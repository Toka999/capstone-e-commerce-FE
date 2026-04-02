//require JWT
const Jwt=require('jsonwebtoken');
//require model
const userModel=require("../Models/UsersModel")
//check header authorization if exist
const auth=async (req,res,next)=>{
    try{
        let token;
        //check if the header authorization starts with Bearer
        if(req.headers.authorization&&req.headers.authorization.startsWith("Bearer")){
            //get the token sent in the request without the bearer
            token=req.headers.authorization.split(' ')[1];
        }
        if(!token){return res.status(401).json({message:"You are not logged in!"})}
        //use verify function to decode the incoming tkoen and extract the payload and signature
        //pass the token and the secret key from dot env to hash it again and compare it with the token signature
        //if same verify function returns the token decoded
        const decoded=await Jwt.verify(token,process.env.JWT_SECRET_KEY);
        //get user id from token and check if it exists in db
        let _id=decoded._id;
        const currentUser=await userModel.findById(_id);
        if(!currentUser){return res.status(401).json({message:"You are not reigstred!"})}
        //assign the current user to req and call next
        req.user=currentUser;
        next();

        
    }catch(err){next(err)}
    
}

module.exports={auth};


