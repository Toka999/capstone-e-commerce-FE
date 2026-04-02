const roleAuth=(req,res,next)=>{
    try{
        if (req.user.role!=="admin"){return res.status(401).json({message:"you are not authorized to edit or update products"})}
        next();
    }catch(error){next(err)}
}

module.exports={roleAuth}