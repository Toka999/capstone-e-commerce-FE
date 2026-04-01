import "./Header.css"
import { Link } from 'react-router-dom';


function Header(){
    return(
        <header  className="header d-flex justify-content-center " style={{height:"%"}}>
            <div className="center d-flex flex-row justify-content-between mx-5 pe-5" style={{width:"70%"}}>
                <div className="left d-flex flex-row align-items-center">
                    <div className="d-flex flex-row align-items-center me-3 x" style={{}}>
                        <i className="fa-regular fa-envelope me-1"></i>
                        <Link to="#" className="text-decoration-none  text-light">mhhasanul@gmail.com</Link>
                    </div>    
                    <div className="d-flex flex-row align-items-center x" style={{}}>
                        <i className="fa-solid fa-phone me-1"></i>
                        <Link to="#" className="text-decoration-none  text-light">(12345)67890</Link>
                    </div> 
                </div>  

                <div className="right d-flex flex-row align-items-center ">
                    <div className="dropdown " >
                        <button className="btn btn-transparent text-light  dropdown-toggle x " type="button"  aria-expanded="false" data-bs-toggle="dropdown">English</button>
                        <ul className="dropdown-menu">
                            <li><Link to="#" className="dropdown-item">Arabic</Link></li>
                            <li><Link to="#" className="dropdown-item">Spanich</Link></li>
                            <li><Link to="#" className="dropdown-item">French</Link></li>
                        </ul>
                    </div>
                    <div className="dropdown ">
                        <button className="btn btn-transparent text-light  dropdown-toggle x " type="button"  aria-expanded="false" data-bs-toggle="dropdown">USD</button>
                        <ul className="dropdown-menu">
                            <li><Link to="#" className="dropdown-item">LE</Link></li>
                            <li><Link to="#" className="dropdown-item">EUR</Link></li>
                            <li><Link to="#" className="dropdown-item">SUD</Link></li>
                        </ul>
                    </div>

                    <div className="d-flex flex-row align-items-center me-3 x" style={{}}>
                        <Link to="login" className="text-decoration-none  text-light me-1 ">Login</Link>
                        <i className="fa-regular fa-user"></i>
                    </div>

                    <div className="d-flex flex-row align-items-center me-3 x" style={{}}>
                        <Link to="#" className="text-decoration-none  text-light me-1 ">Wishlist</Link>
                        <i className="fa-regular fa-heart "></i>
                    </div>
                    <div>
                        <i className="fa-solid fa-cart-shopping x"></i>
                    </div>

                </div>
            </div>

        </header>

    ) 
}
export default Header;