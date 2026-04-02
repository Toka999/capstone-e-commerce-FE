const Category=require("../Models/CategoriesModel");

//CREATE Category

const createCategory=async (req,res)=>{
try{
    const newCategory=await Category.create(req.body);
    res.status(201).json({Message:"Category added!",newCategory});
}catch(err){next(err)}
}
//GET ALL Category
const getAllCategory=async (req,res)=>{
try{
    const allCategory=await Category.find();
    if (allCategory){
        return res.status(200).json({Message:"All Categories are:",allCategory})
    }else{return res.status(404).json({Message:"Categories not found:"});}
}catch(err){next(err)}
}

//GET Category BY _id
const getCategoryByid=async (req,res)=>{
try{
    const Category=await Category.findByid(req.params._id);
        if (Category){
        return res.status(200).json({Message:"Category:",Category})
    }else{return res.status(404).json({Message:"Category is not found:"});}
}catch(err){next(err)}
}

//UPDATE Category

const updateCategory=async (req,res)=>{
try{
    const Category=await Category.findByidAndUpdate(
        req.params._id,
        req.body,
        {
            new:true,
            runValidators:true
        }
    );
        if (Category){
        return res.status(200).json({Message:"Category:",Category})
    }else{return res.status(404).json({Message:"Category is not found:"});}
}catch(err){next(err)}
}

//DELETE Category
const deleteCategory=async (req,res)=>{
try{
    const Category=await Category.findByidAndDelete(req.params._id);
        if (Product){
        return res.status(200).json({Message:"Category deleted:",Category})
    }else{return res.status(404).json({Message:"Category is not found:"});}
}catch(err){next(err)}
}

module.exports={
    createCategory,
    getAllCategory,
    getCategoryByid,
    updateCategory,
    deleteCategory
};