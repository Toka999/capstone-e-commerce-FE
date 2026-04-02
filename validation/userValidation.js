//joi
const Joi=require("joi");
//build middleware
const regiserValidation= (req,res,next)=>{
    //build schema
    const schema=Joi.object({
        name:Joi.string().required(),
        email:Joi.string().email().required(),
        password:Joi.string().required(),
        role:Joi.string().valid("user","admin").default("user")
    });

    //validate req body and make it gatther all errors at once and remove extra data
    const {error,value}= schema.validate(req.body,{abortEarly:false,stripUnknown:true});
    //get errors and value 
    if (error)
    {  
        return res.status(400).json({
            status: 'fail',
            message: error.details[0].message
        });
    }
    //assign values to req.body
    req.body=value;
    //call next
    next();
    
} 
 

const loggingValidation= (req,res,next)=>{
    const schema=Joi.object({
        email:Joi.string().email().required().messages({
            'string.email':"Please enter valid email",
            "any.required":"Email is required"
        }),
        password:Joi.string().required().messages({
            "any.required":"password is required"
        })

    });
    const {error, value}= schema.validate(req.body,{
        abortEarly:false,
        stripUnknown:true
    });
    if (error){return res.status(400).json({
        status:"fail",
        message:error.details[0].message
    })}
    req.body=value;
    next();
}

module.exports={regiserValidation,loggingValidation}
