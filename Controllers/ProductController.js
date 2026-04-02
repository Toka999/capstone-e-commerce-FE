const products=require("../Models/ProductModel");

//CREATE PRODUCT

const createProduct=async (req,res)=>{
try{
    const newProduct=await products.create(req.body);
    res.status(201).json({Message:"Product added!",newProduct});
}catch(err){console.log(err);}
}
//GET ALL PRODUCTS
const getAllProducts=async (req,res)=>{
try{
    const allProducts=await products.find();
    if (allProducts){
        return res.status(200).json({Message:"All products are:",allProducts})
    }else{return res.status(404).json({Message:"products not found:"});}
}catch(err){console.log(err);}
}


//GET ALL PRODUCTS BY CATEGORY ID
const getAllProductsByCategory=async (req,res)=>{
    try{
        const { catId } = req.params;
        const filteredProducts = await products.find({ categoryId: catId }).populate("categoryId");

        if (filteredProducts.length > 0) 
        {
            return res.status(200).json({
                Message: "Products for this category:",
                count: filteredProducts.length,
                allProducts: filteredProducts
            });
        } 
        else 
        {
            return res.status(404).json({ Message: "No products found in this category" });
        }
    }catch(err)
    {
        console.log(err);
        res.status(500).json({ Message: "Server Error" });
    }
}

//GET PRODUCT BY ID
const getProductById=async (req,res)=>{
try{
    const Product=await products.findById(req.params._id).populate("categoryId");
        if (Product){
        return res.status(200).json({Message:"product:",Product})
    }else{return res.status(404).json({Message:"product is not found:"});}
}catch(err){console.log(err);}
}

//UPDATE PRODUCT

const updateProduct=async (req,res)=>{
try{
    const Product=await products.findByIdAndUpdate(
        req.params._id,
        req.body,
        {
            new:true,
            runValidators:true
        }
    );
        if (Product){
        return res.status(200).json({Message:"product:",Product})
    }else{return res.status(404).json({Message:"product is not found:"});}
}catch(err){next(err)}
}

//DELETE PRODUCT
const deleteProduct=async (req,res)=>{
try{
    const Product=await products.findByIdAndDelete(req.params._id);
        if (Product){
        return res.status(200).json({Message:"product deleted:",Product})
    }else{return res.status(404).json({Message:"product is not found:"});}
}catch(err){next(err)}
}


const addPicturesToProduct=async(req,res)=>{
    try{
        if(!req.file){return res.status(400).json({message:"No images provided!"})}
    const product=await products.findByIdAndUpdate(
        req.params._id,
        {image:req.file.path},
        {
            new:true,
        }
    );
    if(!product){return res.status(404).json({message:"No such product!"})}
    res.status(200).json({message:"Images uploaded",product:product});
    
    }
    catch(error){next(err)}
    
}

module.exports={
    createProduct,
    getAllProducts,
    getProductById,
    updateProduct,
    deleteProduct,
    addPicturesToProduct,
    getAllProductsByCategory
};