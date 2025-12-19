import { Menu, X } from "lucide-react";
import logo from "/logo.png";
import { useState } from "react";

const NavBar = () => {
  const [menuMobileIsOpen, setMenuMobileIsOpen] = useState(false);
  const toggleMobileMenu = () => {
    setMenuMobileIsOpen((prev) => !prev);
  };
  const closeMenuMobile=()=>{
    setMenuMobileIsOpen(false)
  }
  return (
    <nav className=" fixed z-50 top-0 w-full transition-all duration-300 bg-slate-950/20 backdrop-blur-sm ">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 sm:px-6 ">
        <div className="flex justify-between items-center h-14 sm:h-16 md:h-20">
          <div className="flex justify-center space-x-1 group cursor-pointer">
            <div>
              <img
                src={logo}
                alt="Coder Flow"
                className="w-6 h-6 sm:w-8 sm:h-8 "
              />
            </div>
            <span className="text-lg sm:text-xl md:text-2xl font-medium space-x-0S">
              <span className="text-white ">Code </span>
              <span className="text-blue-400 -ml-1">Flow</span>
            </span>
          </div>
          <div className="hidden md:flex items-center justify-center space-x-6 lg:space-x-8 ">
            <a
              href="#features"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Pricing
            </a>
            <a
              href="#testimonials"
              className="text-gray-300 hover:text-white text-sm lg:text-base"
            >
              Testimonials
            </a>
          </div>
          <button
            className="md:hidden flex items-center justify-center p-2 text-gray-300 hover:text-white"
            onClick={toggleMobileMenu}
          >
            {!menuMobileIsOpen ? (
              <Menu className="h-5 w-5 sm:h-6 sm:w-6" />
            ) : (
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            )}
          </button>
        </div>
      </div>
      {menuMobileIsOpen && (
        <div className="flex-col md:hidden items-center justify-cente  bg-slate-950/95 backdrop-blur-lg border-t-4 border-slate-800 animate-in slide-in-from-top duration-300 ">
          <div className="px-4 py-4 sm:py-6 sm:px-6 space-y-4">
            <a
              href="#features"
              className=" block text-gray-300 hover:text-white text-sm lg:text-base"
            onClick={ closeMenuMobile} >
              Features
            </a>
            <a
              href="#pricing"
              className="block text-gray-300 hover:text-white text-sm lg:text-base"
                  onClick={ closeMenuMobile}
           >
              Pricing
            </a>
            <a
              href="#testimonials"
              className=" block text-gray-300 hover:text-white text-sm lg:text-base"
                        onClick={ closeMenuMobile}
            >
              Testimonials
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};
export default NavBar;
