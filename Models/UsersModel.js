//reqiure mongoose
const mongoose=require("mongoose");

//require bcrypt
const bcrypt=require("bcryptjs");
//build mongoose schema for users
const UserSchema=new mongoose.Schema({
name:{type:String ,required:true},
email:{type:String , unique:true ,required:true},
password:
{
    type:String ,
    required:true,
    //never return password in any respose until i write a query for that
    select:false
    
},
role:{type:String,enum:["admin","user"],default:"user"}
},{timestamps:true});

//hash password before saving
UserSchema.pre("save",async function(){
    if(!this.isModified("password")){return ;}
    this.password=await bcrypt.hash(this.password,12);
}
);

//add a method to the userschema to comapre passwords for logging as a helper in the controller
UserSchema.methods.comparePasswords= async function(loggedPass,storedPass){
    return await bcrypt.compare(loggedPass,storedPass);
}


//save schema as a model
const users=mongoose.model("UserSchema",UserSchema);

//export model
module.exports=users;