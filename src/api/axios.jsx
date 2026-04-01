import axios from "axios";
const api=axios.create({
    baselURL:"http://localhost:8000/auth/"
});

api.interceptors.request.use((req)=>{
    const token=localStorage.getItem("token");
    if(token){
        req.headers.Authorization=`Bearer ${token}`
    }
    return req;
})
export default api;