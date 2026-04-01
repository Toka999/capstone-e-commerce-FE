import sponsers from "../../assets/sponsers.png";
import "./Login.css";
import {useState} from "react";
import { useNavigate } from "react-router-dom";;
import axios from "axios";
import Topper from "../../components/Topper/Topper";
//import { useForm } from "react-hook-form";



function Login(){
    
    const [email,setEmail]=useState("");
    const [password,setPassword]=useState("");
    const Navigate=useNavigate();
    const HandelLogin= async (e)=>{
        try{
            e.preventDefault();
            const responce= await axios.post("http://127.0.0.1:8000/auth/login",{
                email:email,
                password:password
            });
            if(responce.data.status=="success"){
                localStorage.setItem("UserId",responce.data.data.id);
                localStorage.setItem("token",responce.data.data.token);
                console.log("Check this ID:", responce.data);
                Navigate("/profile");
            }

        }catch(err){
            console.log(err);
        }
    }

return(
    <>
    <Topper title={"Login"} breadcrumb={"Login"}></Topper>
    <div className="d-flex flex-column align-items-center">
         <div className="card w-25 h-25 shadow d-flex flex-column m-auto mt-1 mb-5 text-center p-5 justify-content-center">
            <h3 className="fw-bold text-dark align-text-center pt-5">Login</h3>
            <p className="text-secondary text-center">Please login using account detail bellow</p>
            <form onSubmit={HandelLogin} className="d-flex flex-column mb-5 mt-5 pb-5">
                <input type="email"  className="email mb-3 p-2 border border-secondary-subtle rounded-1" placeholder="Email Address" onChange={(e)=>{setEmail(e.target.value)}}/>
                <input type="password"  className="password mb-3 p-2 border  border-secondary-subtle rounded-1" placeholder="Password" onChange={(e)=>{setPassword(e.target.value)}}/>
                <button type="submit" className="sign-in">Sign In</button>
            </form>
        </div>
        <img src={sponsers} className="w-50 mb-3" alt="" />

    </div>
    
    </>
)
}

export default Login