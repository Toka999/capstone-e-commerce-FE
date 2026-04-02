//require(jwt)
const Joi=require("joi");
//build middleware
const categoryValidation=(req, res,next)=>{
    //build schema
    const schema=Joi.object({
        name:Joi.string().required(),
        description:Joi.string().required()
    });

    //validate req.body , abort early , remove extra
    const {error,value}=schema.validate(req.body,{
        abortEarly:false,
        stripUnknown:true
    });
    //check if there are errors
    if(error){return res.status(400).json({status:"fail",message:error.details[0].message})}
    //assign value to req.body
    req.body=value;
    //call next
    next();

}

//export validator
module.exports={categoryValidation}

 