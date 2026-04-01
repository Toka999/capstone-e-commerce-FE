import "./Navbar.css"
import logo from "../Hekto.png";
import { Link } from 'react-router-dom';
 
function Navbar(){
    return(
    <nav className="navbar navbar-expand-lg ms-5 d-flex justify-content-start ps-5">
        <div className="center">
            <div className="container-fluid d-flex flex-row ">
                <Link to="home" className="navbar-brand  text-decoration-none"> <img src={logo} alt="" className="w-100 h-100" /></Link>
                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0 ">
                        <li className="nav-item">
                        <Link className=" nav-link text-decoration-none active home" aria-current="page" to="home">Home</Link>
                        </li>
                        <li className="nav-item">
                        <Link className=" nav-link text-decoration-none text-dark" to="categories">Categories</Link>
                        </li>
                        <li className="nav-item">
                        <Link className=" nav-link text-decoration-none text-dark" >About</Link>
                        </li>

                    </ul>
                    <form className="d-flex border form-search me-5" role="search">
                        <input className="form-control  border border-0" type="search"  aria-label="Search"/>
                        <div className="Magni"> <button className="btn" type="submit"><i className="fa-solid fa-magnifying-glass text-light"></i></button></div>    
                    </form>
                </div>
            </div>
        </div> 
    </nav>
    );
}

export default Navbar