
// import { Logo } from "./logo";
// import { NavMenu } from "./nav-menu";
// import { NavigationSheet } from "./navigation-sheet";

// import SearchBar from "@/components/navbar-01/searchber/search";

// const Navbar = () => {
//   return (
//     <div className=" ">
//       <nav className="h-15  border-b">
//         <div className="h-full flex items-center justify-between max-w-(--breakpoint-xl) mx-auto px-4 sm:px-6 lg:px-8">
//           <Logo />

//           {/* Desktop Menu */}
//           <NavMenu className="hidden md:block" />

//           <div className=" flex items-center gap-3">
//             <SearchBar/>

//             {/* Mobile Menu */}
//             <div className="md:hidden">
//               <NavigationSheet />
//             </div>
//           </div>
//         </div>
//       </nav>
//     </div>
//   );
// };

// export default Navbar;
"use client";


import { Button } from "@/components/ui/button";
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";


const Navbar = () => {
  return (
    <header className="w-full border-b bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50">
      <nav className="h-16 flex items-center justify-between max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <Logo />
        </div>

       
        <div className="hidden md:flex items-center">
          <NavMenu />
        </div>
        

        
        <div className="flex items-center gap-3">
      
          <Button className="hidden md:block">Get Start</Button>

        
          <div className="md:hidden">
            <NavigationSheet />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;



