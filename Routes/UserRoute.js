//require user controllers
const UserController=require("../Controllers/AuthController");
const {auth}=require("../Middlewares/AuthMiddleware");


//require express
const express=require("express");
//use express router
const router=express.Router();

const {regiserValidation,loggingValidation}=require("../validation/userValidation")

//register hhtp
router.post("/register",regiserValidation,UserController.userRegister);

//login http
router.post("/login",loggingValidation,UserController.userLogin);

router.get("/user/:_id",auth,loggingValidation,UserController.GetUser);

//export module
module.exports=router;