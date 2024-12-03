import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-scroll";
import pdfIcon from "../../public/assets/logo_easy.svg";
import money from "../../public/assets/money.png";
import { CgMenuRightAlt, CgClose } from "react-icons/cg";
// Import close icon for mobile menu
import { analytics, logEvent } from "../Firebase";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "Navbar.web"); // Correct usage of logEvent
  }, []);

  const handleNavigation = (path, toolPath) => {
    if (toolPath) {
      navigate(path, { state: { toolPath } });
    } else {
      navigate(path);
    }
  };

  return (
    <>
      <div className="sticky w-full bg-white lg:py-5 md:py-3 md:shadow-none shadow z-50 ">
        <div className="2xl:w-[1280px] lg:w-full  2xl:px-0 lg:px-5 md:px-1 p-2 mx-auto flex items-center justify-between font-medium">
          {/* Logo */}
          <div className="xl:w-38 lg:w-28 md:w-38">
            <NavLink className="h-2 xl:w-38 lg:w-28 md:h-16" to="/">
              <img src={pdfIcon} alt="logo" className="h-12 md:h-16" />
            </NavLink>
          </div>

          {/* Earn Money Button - Centered on mobile */}
          <div
            className="md:hidden flex-grow flex justify-center"
            title="Coming Soon"
          >
            <button className="bg-[#059C9C] text-white text-sm flex items-center gap-1 px-4 py-2 rounded-full">
              <img src={money} alt="money bag" />
              Earn Money
            </button>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex lg:gap-7 xl:ml-28 xl:text-xl lg:text-lg md:text-[12px] md:gap-4 font-semibold text-gray-800">
            <NavLink to="/compress" className="hover:text-[#30aab1]">
              Compress Pdf
            </NavLink>
            <NavLink
              to=" "
              className="hover:text-[#30aab1]"
              title="coming soon"
            >
              Convert Pdf
            </NavLink>
            <NavLink to="/merge" className="hover:text-[#30aab1]">
              Merge Pdf
            </NavLink>
            <NavLink to="/split" className="hover:text-[#30aab1]">
              Split Pdf
            </NavLink>
            <Link
              to="tools"
              spy={true}
              smooth={true}
              offset={50}
              duration={500}
              className="hover:text-[#30aab1] cursor-pointer"
            >
              All Tools
            </Link>
          </div>

          {/* Login and Earn Money button on Desktop */}
          <div className="hidden md:flex items-center gap-4 md:text-[12px] lg:text-sm xl:text-lg">
            {/* <span className="hidden md:block">Log In</span> */}
            <button
              className="bg-[#059C9C] text-white text-sm flex items-center md:gap-1 px-2 rounded-full xl:px-5 md:px-2 md:py-2 lg:text-lg"
              title="Coming Soon"
            >
              <img src={money} alt="money bag" />
              Earn Money
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div
            className="text-4xl font-bold md:hidden cursor-pointer"
            onClick={toggleMenu}
          >
            {isOpen ? <CgClose /> : <CgMenuRightAlt />}
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div
            className={`absolute h-screen top-[4.6rem] right-0 h-full bg-white text-center text-lg shadow-lg border py-3 transition-transform transform ${
              isOpen ? "translate-x-0" : "translate-x-full"
            } md:hidden w-48`}
          >
            <NavLink
              to="/compress"
              className="block py-2 hover:bg-gray-100"
              onClick={toggleMenu}
            >
              Compress Pdf
            </NavLink>
            {/* <NavLink
              to=""
              className="block py-2 hover:bg-gray-100"
              onClick={toggleMenu}
            >
              Convert Pdf
            </NavLink> */}
            <NavLink
              to="/merge"
              className="block py-2 hover:bg-gray-100"
              onClick={toggleMenu}
            >
              Merge Pdf
            </NavLink>
            <NavLink
              to="/split"
              className="block py-2 hover:bg-gray-100"
              onClick={toggleMenu}
            >
              Split Pdf
            </NavLink>
            <Link
              to="tools"
              spy={true}
              smooth={true}
              offset={50}
              duration={500}
              className="block py-2 hover:bg-gray-100 cursor-pointer"
              onClick={toggleMenu}
            >
              All Tools
            </Link>
          </div>
        )}
      </div>
    </>
  );
};

export default Navbar;
