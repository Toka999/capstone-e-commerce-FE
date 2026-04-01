import "./ProductCard.css"
import { Link } from 'react-router-dom';
function ProductCard({product}){
    return(
        <div className="card d-flex flex-column shadow pb-5   w-75 mt-5 mx-1 position-relative">
            
            <img  className="bg-secondary-subtle p-2 pe-0 pic "src={`http://localhost:8000/${product.image.replace('\\', '/')}`}alt="" />
            <div className="card-bod pt-5 pb-2 mb-5 px-5">
                <h5 className="card-title name "><b>{product.name}</b></h5>
                <p className="card-text description">{product.description}</p>
                <p className="card-text price"><b>{product.price}LE</b></p>
            </div>
            <div className="d-flex flex-row  px-5 position-absolute bottom-0 mb-4 gap-5 ">
               <Link className="text-decoration-none text-dark  pe-5" to={`/products/${product._id}`}><i className="fa-solid fa-2xl fa-cart-shopping x"></i></Link> 
               <Link className="text-decoration-none text-dark " to={`/products/${product._id}`}><i className="fa-regular fa-heart fa-2xl"></i></Link>      
            </div>
        </div>
    );
}

export default ProductCard