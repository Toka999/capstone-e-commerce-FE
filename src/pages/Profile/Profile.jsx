import { useEffect, useState } from "react";
import user from "../../assets/Sample_User_Icon.png"
import Topper from "../../components/Topper/Topper"
import axios from "axios";

function Profile(){
    const[name,setname]=useState(" ");
    const[email,setemail]=useState(" ");
    const[role,setrole]=useState(" ");
    
    useEffect(()=>{
        const getUser=async ()=>{
            try{
                const userId=localStorage.getItem("UserId");
                const userToken=localStorage.getItem("token");
                const user=await axios.get(`http://127.0.0.1:8000/auth/user/${userId}`,{
                    headers:{"Authorization":`Bearer ${userToken}`}
                });
                if(!user){console.log("User NotFound")}
                else{
                    
                    setname(user.data.data.name);
                    setemail(user.data.data.email);
                    setrole(user.data.data.role);
                }
            }catch(err){console.log(err)}
            
        }    
        getUser();
    },[]);
        
    return(
    <>
        <Topper title={`Welcome ${name}`} breadcrumb={"Profile"}></Topper>
        <div className="card w-25 shadow d-flex flex-column m-auto  my-5 justify-content-center align-items-center">
            <div className="  d-flex justify-content-center align-items-center">
                <img src={user} className="rounded-circle bg-secondary-subtle w-50 p-2 pe-0 pic m-5" alt="" />
            </div>
            <div className="border border-bottom border-dark w-75 mb-5"></div>
            <div className="user-info mb-5 pb-5"> 
                <p><b className="fs-3">Name :{`${name}`}</b></p>
                <p><b className="fs-3">Email: {`${email}`} </b></p>
                <p><b className="fs-3">Role: {`${role}`}</b></p>
            </div>
        </div>    
    </>);

}

export default Profile