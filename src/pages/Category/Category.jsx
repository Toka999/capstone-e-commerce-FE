import "./Category.css"
import Topper from "../../components/Topper/Topper"
import Sidebar from "../../components/Sidebar/Sidebar"
import ProductCard from "../../components/ProductCard/ProductCard"
import { useState,useEffect } from "react";
import axios from "axios";
import err from "../../assets/err.png";


function Category(){
    //handel checkboxes
    const [selectedCategories,setSelectedCategories]=useState([]);
    const handleCheck=(id)=>{setSelectedCategories(prev=>prev.includes(id)?prev.filter(item=>item!==id):[...prev,id]);}

    //handel getting categorie from db
    const [categories,setCategories]=useState([]);
    const getAllCategories=async()=>{
        try{
            const token = localStorage.getItem('token');
            const respond=await axios.get('http://localhost:8000/auth/categories',{headers:{Authorization: `Bearer ${token}`}});
            setCategories(respond.data.allCategory);
        }catch(err){
            console.log("Error fetching categories:", err);
        }
        
    }
    useEffect(()=>{
        getAllCategories()
    },[]);

    //handel getting products having same categories
    const [products,setProducts]=useState([]);
    const gettingMatchingProducts=async(catId)=>{
        try{
            const URL=catId?`http://localhost:8000/auth/products/${catId}`:`http://localhost:8000/auth/products`
            const response= await axios.get(URL);
            if (response.data && response.data.allProducts) {
            setProducts(response.data.allProducts); 
            } else {
            setProducts([]); 
        }
            
        
        }catch(error){console.log(error);setProducts([]);}
        
    }

   useEffect(() => {
    const fetchAllSelected = async () => {
      
        if (selectedCategories.length === 0) {
            gettingMatchingProducts(); 
            return;
        }

        try {
            
            const requests = selectedCategories.map(id => 
                axios.get(`http://localhost:8000/auth/products/${id}`)
            );

           
            const responses = await Promise.all(requests);

            const allItems = responses.flatMap(res => res.data.allProducts || []);
        
            setProducts(allItems);
        } catch (error) {
            console.log("Error fetching multiple categories:", error);
           
            setProducts([]); 
        }
    };

    fetchAllSelected();
}, [selectedCategories]);

    return(
        <>
        <Topper title={"Categories"} breadcrumb={"Categories"}></Topper>
        <section >
            <header>
                <div >
                    <h3 className="blueblack"><b>Ecommerce Acceories & Fashion item</b> </h3>
                </div>
            </header>
            <div className="d-flex flex-row">
                <Sidebar categories={categories} onCategoryChange={handleCheck} selected={selectedCategories} />
                <div className="cards  d-flex flex-wrap row w-100">
                    {products.length > 0 ? ( products.map((item) => (
                        <div key={item._id} className="col-md-3 mb-4">
                    <ProductCard product={item} />
                    </div>))) : ( <img src={err}  alt="" className="w-50 ms-5 h-75"/>)}
                </div>
            </div>
        </section>
        </>
    )

}

export default Category