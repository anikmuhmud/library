import HomePage from "@/components/Home";
import AboutUs from "@/components/Home/about/AboutUs";
import FontLayuot from "@/components/layout/appLayout";
import { createBrowserRouter } from "react-router";


const router = createBrowserRouter([
    {
        path: "/",
        Component: FontLayuot,
        children:[
           {
            index: true,
            Component:HomePage,
           },
           {
            path:"/about",
            Component:AboutUs,
           }
        ]
    }
])
export default router