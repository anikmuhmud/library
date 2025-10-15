

import BestBook from "@/components/googleApi/BestBook";
import History from "@/components/googleApi/BestIslamiBook";
import BestIslamikBook from "@/components/googleApi/islamikBook";
import HeroPage from "@/components/Home/hero";
import AnimatedStats from "@/components/Home/parsentic/parsrntic";



function HomePage() {
    return ( 
        <>
        <HeroPage/>
        <AnimatedStats/>
        <BestBook/>
         <History/>
        <BestIslamikBook/>
        {/* <IslamicBookSection/> */}
       
        
        </>
     );
}

export default HomePage;