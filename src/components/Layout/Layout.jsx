import Footer from "../Footer/Footer";
import Header from "../Header/Header";
import Navbar from "../Navbar/Navbar";


import {Outlet} from "react-router-dom"


function Layout(){

    return(
        <>
        <Header/>
        <Navbar/>
        
        <Outlet/>
        <Footer/>
        </>
    );
}

export default Layout