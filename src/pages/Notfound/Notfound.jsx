import err from "../../assets/err.png";
import Topper from "../../components/Topper/Topper";

function Notfound(){
    return(

        <>
            <Topper title={"Not Found 404"} breadcrumb={"Error"}></Topper>
            <section className="d-flex  justify-content-center">
                <img src={err}  alt=""/>
            </section>
        </>
    );
}

export default Notfound