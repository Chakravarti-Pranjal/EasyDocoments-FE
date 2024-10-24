import React from "react";
import { NavLink } from "react-router-dom";
import { Link } from "react-scroll";
import facebook from "../../public/assets/img_fb.svg";
import { BiLogoInstagramAlt } from "react-icons/bi";
import playStore from "../../public/assets/img_play_store.png";
import { FaLinkedin } from "react-icons/fa";
import { analytics, logEvent } from "../Firebase";
import { useEffect } from "react";

const Footer = () => {
  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "Footer.web"); // Correct usage of logEvent
  }, []);
  return (
    <footer className="bg-[#44B7BC] text-white py-8 z-50 w-full">
      <div className="px-4 z-50">
        <div className="flex flex-wrap justify-between z-50 xl:w-[1380px] mx-auto">
          <div className="w-full text-center sm:w-1/3 mb-6 sm:mb-0">
            <h2 className="text-lg font-bold mb-4">Home</h2>
            <ul>
              <li className="mb-2">
                <a href="" className="hover:underline font-[inter]">
                  Features
                </a>
              </li>
              <li className="mb-2">
                <a href="" className="hover:underline font-[inter]">
                  Tools
                </a>
              </li>
              <li className="mb-2">
                <NavLink
                  to="https://play.google.com/store/apps/details?id=com.pando.easydocuments&hl=en"
                  className="flex flex-col justify-center items-center"
                  target="_blank"
                >
                  <p className="text-sm">Download App</p>
                  <img src={playStore} alt="" className="w-48" />
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="w-full text-center sm:w-1/3 mb-6 sm:mb-0">
            <h2 className="text-lg font-bold mb-4">Product</h2>
            <ul>
              <li className="mb-2">
                <a
                  href="https://xbinlegal.pandoconsultants.com/"
                  className="hover:underline font-[inter]"
                  target="_blank"
                >
                  Xbinlegal
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="https://studentscorners.com/"
                  className="hover:underline font-[inter]"
                  target="_blank"
                >
                  Student Corner
                </a>
              </li>
              <li className="mb-2">
                <a
                  href="https://kabadijee.com/"
                  className="hover:underline font-[inter]"
                  target="_blank"
                >
                  Kabadi Jee
                </a>
              </li>
            </ul>
          </div>
          <div className="w-full text-center sm:w-1/3">
            <h2 className="text-lg font-bold mb-4">Our Story</h2>
            <ul>
              <li className="mb-2">
                <NavLink
                  to="/privacy-policy"
                  className="hover:underline font-[inter]"
                >
                  Privacy
                </NavLink>
              </li>
              <li className="mb-2 cursor-pointer">
                <Link
                  to="faq"
                  spy={true}
                  smooth={true}
                  offset={50}
                  duration={500}
                  className="hover:underline font-[inter]"
                >
                  FAQ
                </Link>
              </li>
              <li className="mb-2">
                <NavLink
                  to="/terms-and-condition"
                  className="hover:underline font-[inter]"
                >
                  Terms & Condition
                </NavLink>
              </li>
              <li className="flex justify-center space-x-4 mt-4 items-center">
                <a
                  href="https://www.facebook.com/profile.php?id=61565181114307"
                  target="_blank"
                >
                  <img
                    src={facebook}
                    alt="Facebook"
                    className="rounded-full p-1"
                  />
                </a>
                <span className="rounded-full bg-white text-[#44B7BC] p-1 text-center flex items-center">
                  <a
                    href="https://www.instagram.com/easydocoments/?next=%2F"
                    target="_blank"
                  >
                    <BiLogoInstagramAlt className="text-[23px]" />
                  </a>
                </span>
                <span className="rounded-full bg-white text-[#44B7BC] p-1 text-center flex items-center">
                  <FaLinkedin className="text-[23px]" />
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-8">
          <p className="text-sm font-[inter] font-normal">
            &copy; copyright {new Date().getFullYear()}, All Rights Reserved by
            Pando India Software Consultants
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
