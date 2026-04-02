const express=require("express");//call express
const morgan=require("morgan");
const app=express();//run express
require("dotenv").config();//search for the dot env function in the root to parse vars
const port=process.env.PORT||8000;
const mongoose=require("mongoose");
app.use(express.json());

//connect react with nodejs
const cors=require("cors");
app.use(cors());

const productRoute=require("./Routes/ProductRoute");
const categoryRoute=require("./Routes/CategoryRoute");
const userRoute=require("./Routes/UserRoute");

app.use("/auth",userRoute);
app.use("/auth",productRoute);
app.use("/auth",categoryRoute);

//uploads folder is accessible
app.use('/Uploads', express.static('Uploads'));

async function connectMongoose(){
try{
    await mongoose.connect(process.env.DB_CONNECTION)
    .then(console.log("Database Connected!"));
}catch(err){console.log(err);}
}

if(process.env.NODE_ENV==='development')
{
    app.use(morgan('dev'));
}

if(process.env.NODE_ENV==="production")
{
    app.use(morgan('combined'));
}

connectMongoose();

const errorHandler=require("./Middlewares/ErrorHandler.js")
app.use(errorHandler);
app.listen(port,()=>{
    console.log(`Listenining to port ${port}`);
})