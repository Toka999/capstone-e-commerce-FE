import "./Footer.css" 
import hekto from "../Hekto.png"
import { Link } from 'react-router-dom';
function Footer(){
    return(
        <footer className="">

            <div className="center p-5 d-flex ms-5 flex-row">
                <div className="col-5 ">
                    <Link to="home"><img src={hekto} alt=""/></Link>
                    
                    <form action="" className="footerForm d-flex py-1 flex-row border border-0 mt-5">
                        <input type="email" placeholder="Enter Email Address" className="ps-3 border border-0 bg-transparent"/>
                        <Link type="button" className="subt border border-0 rounded-1 px-5 py-2 text-decoration-none" to="register">Sign Up</Link>
                    </form>
                    <div className="pt-4 d-flex flex-column">
                        <Link to="#" className="text-decoration-none text-secondary x">Contact Info</Link>
                        <Link to="#" className="text-decoration-none text-secondary x">17 Princess Road, London, Greater London NW1 8JR, UK</Link>
                    </div>

                </div>
                <div className="col-2 ms-2">
                    <div>
                        <h5><Link to="categories" className="text-decoration-none text-dark x"><b>Categories</b></Link></h5>
                        <p><Link to="" className="text-decoration-none text-secondary x">Laptops & Computers</Link></p>
                        <p><Link to="" className="text-decoration-none text-secondary x">Cameras & Photography</Link></p>
                        <p><Link to="" className="text-decoration-none text-secondary x">Smart Phones & Tablets</Link></p>
                        <p><Link to="" className="text-decoration-none text-secondary x">Video Games & Consoles</Link></p>
                        <p><Link to="" className="text-decoration-none text-secondary x">Waterproof Headphones</Link></p>

                    </div>
                </div>
                <div className="col-2 ms-5">
                    <h5><Link to="" className="text-decoration-none text-dark x"><b>Customer Care</b></Link></h5>
                    <p><Link to="" className="text-decoration-none text-secondary x">My Account</Link></p>
                    <p><Link to="" className="text-decoration-none text-secondary x">Discount</Link></p>
                    <p><Link to="" className="text-decoration-none text-secondary x">Returns</Link></p>
                    <p><Link to="" className="text-decoration-none text-secondary x">Orders History</Link></p>
                    <p><Link to="" className="text-decoration-none text-secondary x">Order Tracking</Link></p>

                </div>
                <div className="col-2 ms-3">
                    <h5><Link to="" className="text-decoration-none text-dark x"><b>Pages</b></Link></h5>
                    <p><Link to="" className="text-decoration-none text-secondary x">Blog</Link></p>
                        <p><Link to="" className="text-decoration-none text-secondary x">Browse the shop</Link></p>
                        <p><Link to="" className="text-decoration-none text-secondary x">Category</Link></p>
                        <p><Link to="" className="text-decoration-none text-secondary x">Pre-Built Pages</Link></p>
                        <p><Link to="" className="text-decoration-none text-secondary x">Visual Composer Elements</Link></p>

                </div>
            </div>

 
            <div className="footerBottom d-flex justify-content-start px-5  pt-2">
                <div className="footerCenter d-flex flex-row justify-content-between ms-5">
                    <p className="text-secondary">©Webecy - All Rights Reserved</p>
                    <div className="icons d-flex flex-row ms-5 justify-content-evenly ">
                        <Link to="" className="text-decoration-none text-dark"><i className="fa-brands fa-facebook"></i></Link>
                        <Link to="" className="text-decoration-none text-dark"><i className="fa-brands fa-square-instagram"></i></Link>
                        <Link to="" className="text-decoration-none text-dark"><i className="fa-brands fa-square-twitter"></i></Link>
                    </div>
                </div>
            </div>

        </footer>

    );
}
export default Footer;