const express=require("express");
const router=express.Router();
const productController=require("../Controllers/ProductController");
const {auth}=require("../Middlewares/AuthMiddleware")
const {productValidation}=require("../validation/productValidation");
const{roleAuth}=require("../Middlewares/roleAuthMiddleware");
const upload=require("../Middlewares/multerMiddleware");



//get all products
router.get("/products",productController.getAllProducts);

//get products by category Id
router.get("/products/:catId",productController.getAllProductsByCategory);

//get products by Id
router.get("/productsById/:_id",productController.getProductById);




//add product
router.post("/products",auth,roleAuth,productValidation,productController.createProduct);

//update product
router.put("/products/:_id",auth,roleAuth,productValidation,productController.updateProduct);

//delete product
router.delete("/products/:_id",auth,roleAuth,productValidation,productController.deleteProduct);

//UPLOAD IMAGES
router.post("/products/:_id/upload-image",auth,roleAuth,upload.single('image'),productController.addPicturesToProduct);
module.exports=router;