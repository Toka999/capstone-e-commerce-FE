const express=require("express");
const router=express.Router();
const categoryController=require("../Controllers/CategoryController");
//middlewares
const {categoryValidation}=require("../validation/categoryValidation");
const {auth}=require("../Middlewares/AuthMiddleware");
const{roleAuth}=require("../Middlewares/roleAuthMiddleware");


//get all products
router.get("/categories",categoryController.getAllCategory);

//get products by Id
router.get("/categories/:_id",categoryController.getCategoryByid);



//add product
router.post("/categories",auth,roleAuth,categoryValidation,categoryController.createCategory);


//update product
router.put("/categories/:_id",auth,roleAuth,categoryValidation,categoryController.updateCategory);

//delete product
router.delete("/categories/:_id",auth,roleAuth,categoryController.deleteCategory);

module.exports=router;