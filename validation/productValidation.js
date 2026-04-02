//require joi
const Joi=require("joi");

const categoryModel=require("../Models/CategoriesModel");

//build miidleware
const productValidation=async (req,res,next)=>{
    //build schema
    const schema=Joi.object({
        name:Joi.string().required(),
        description:Joi.string().required(),
        price:Joi.number().required(),
        image:Joi.string(),
        categoryId:Joi.string().hex().length(24).required(),
        //will get the value of created by from http request token not from the user
        
    });
    //validate req.body , abort early , remove extra
    const {error,value}=schema.validate(req.body,{
        abortEarly:false,
        stripUnknown:true
    });
    //check if there are errors
    if(error){return res.status(400).json({status:"fail",message:error.details[0].message})}
    
    try{
        value.createdBy=req.user._id;
         ////chech if category exists in db
        const category=await categoryModel.findById(req.body.categoryId);
        if(!category){return res.status(401).json({
            status:"failed",
            message:"no such category"
        })}
        //assign value to req.body
        req.body=value;
        //call next
        next();
    }catch(error){next(err)}

   
}

//psss:: make the created by extracted from token not as am input

//export 
module.exports={productValidation}