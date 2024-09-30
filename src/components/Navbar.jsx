import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Link } from "react-scroll";
import pdfIcon from "../../public/assets/logo_easy.svg";
import money from "../../public/assets/money.png";
import { CgMenuRightAlt } from "react-icons/cg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavigation = (path, toolPath) => {
    if (toolPath) {
      navigate(path, { state: { toolPath } });
    } else {
      navigate(path);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      const result = await signInWithGoogle();
      console.log("User signed in:", result.user);
      navigate("/"); // Navigate to the home page or any other page after successful login
    } catch (error) {
      console.error("Error signing in with Google:", error.message);
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut(auth);
      console.log("User signed out");
      navigate("/"); // Navigate to the home page or any other page after successful sign out
    } catch (error) {
      console.error("Error signing out:", error.message);
    }
  };

  return (
    <>
      <div className="sticky w-full lg:py-5 md:py-3 ">
        <div className="2xl:w-[1280px] lg:w-[1150px] md:w-[800px] md:px-1 px-1 mx-auto flex items-center justify-between font-medium">
          <div className=" md:w-38">
            <NavLink className="h-2 lg:w-38 md:h-16" to="/">
              <img src={pdfIcon} alt="logo" className="h-12 md:h-16" />
            </NavLink>
          </div>
          <div className=" hidden md:flex  lg:gap-7 lg:ml-28 lg:text-lg md:text-sm md:gap-4 ">
            <NavLink to="/compress" className="hover:text-[#30aab1]">
              Compress Pdf
            </NavLink>
            <NavLink to="/pdf" className="hover:text-[#30aab1]">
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
          <div className="flex items-center gap-4 md:text-sm lg:text-lg">
            <span className="hidden md:block">Log In</span>
            <button className="bg-[#059C9C] text-white text-sm flex items-center md:gap-1 px-2 rounded-full lg:px-5 md:px-2 md:py-2 md:text-lg">
              <img src={money} alt="money bag" />
              Earn Money
            </button>
          </div>

          <div className="text-4xl font-bold md:hidden">
            <CgMenuRightAlt />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
