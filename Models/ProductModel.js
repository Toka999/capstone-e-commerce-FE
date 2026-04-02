const mongoose=require("mongoose");
const ProductSchema=new mongoose.Schema({
name:{type:String ,required:true},
description:{type:String ,required:true},
price:{type:Number ,required:true},
image:{type:String},
categoryId:{type:mongoose.Schema.ObjectId,required:true, ref:"CategorieSchema"},
createdBy:{type:mongoose.Schema.ObjectId,required:true, ref:"UserSchema"},
},
{timestamps:true});
const productSchema=mongoose.model("ProductSchema",ProductSchema);
module.exports=productSchema;