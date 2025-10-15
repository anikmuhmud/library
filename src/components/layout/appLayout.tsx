import Footer from "@/components/Home/footer";
import Navbar from "@/components/navbar-01/navbar-01";
import { Outlet } from "react-router";


function FontLayuot() {
    return ( 
       <>
       <div className="flax flex-col ">
        <Navbar/>
        <div className=" flax-col-1 min-h-screen">
        <Outlet/>
        </div>
        <Footer/>
         </div>
       </>
     );
}

export default FontLayuot;