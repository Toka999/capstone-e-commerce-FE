const mongoose=require("mongoose");
const CategoriesSchema=new mongoose.Schema({

name:{type:String ,required:true},
description:{type:String ,required:true}
},{timestamps:true})
const Categories=mongoose.model("CategorieSchema",CategoriesSchema);
module.exports=Categories;

