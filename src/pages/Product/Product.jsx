import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import "./Product.css"
import Topper from "../../components/Topper/Topper";
import sponsers from "../../assets/sponsers.png";

function Product() {
    const { id } = useParams(); 
    const [product, setProduct] = useState(null);

    useEffect(() => {
        const getProduct = async () => {
            try {
                const response = await axios.get(`http://localhost:8000/auth/productsById/${id}`);
                
                setProduct(response.data.Product); 
            } catch (err) {
                console.log(err);
            }
        };
        getProduct();
    }, [id]);

    if (!product) return <p>Loading...</p>;

    return (
        <>
            <Topper title={"Shop"} breadcrumb={"Shop"}></Topper>
            <div className="container m-auto mt-5 ">
                <div className="row d-flex align-items-center">
                    <div className="col-md-6">
                        <img src={`http://localhost:8000/${product.image}`} className="img-fluid prod" alt={product.name} />
                    </div>
                    <div className="col-md-6">
                        <h1 className="pb-1">{product.name}</h1>
                        <div className="pb-5">
                            <i class="fa-solid fa-star yellow fs-"></i>
                            <i class="fa-solid fa-star yellow fs-"></i>
                            <i class="fa-solid fa-star yellow fs-"></i>
                            <i class="fa-solid fa-star yellow fs-"></i>
                            <i class="fa-regular fa-star fs-"></i>
                            </div>
                        <p className="pb-1">{product.description}</p>
                        <h3 className="pb-1">{product.price} LE</h3>
                        <button className="btn btn-cart ">Add to Cart</button>
                    </div>
                    <img src={sponsers}  />
                </div>
            </div>

        </>
       
    );
}

export default Product;