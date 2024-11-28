import React from "react";
import { FaCheck } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import { Link } from "react-scroll";
import playStore from "../../public/assets/playStore.svg";
import hero from "../../public/assets/hero.png";
import merge from "../../public/assets/merge.svg";
import rotate from "../../public/assets/rotate.svg";
import remove from "../../public/assets/remove.svg";
import compress from "../../public/assets/compress.svg";
import split from "../../public/assets/split.svg";
import read from "../../public/assets/read.svg";
import GoogleAds from "./GoogeleAds";
import { analytics, logEvent } from "../Firebase";
import { useEffect } from "react";

const Hero = () => {
  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "Hero.web"); // Correct usage of logEvent
  }, []);
  return (
    <>
      <div className="w-full bg-[#F8FEFE] lg:pt-16  pt-10 overflow-hidden  2xl:h-[63rem] xl:h-[55rem] lg:h-[54rem] md:h-[43.8rem] h-[505px]">
        <div className="2xl:w-[1280px] xl:w-[1080px]  mx-auto text-center leading-[33px] relative">
          <h1 className=" font-bold lg:text-7xl md:text-6xl  text-[2.3rem]  ">
            All-in-One{" "}
            <span className=" bg-[#DFFAE1] px-3 rounded md:rounded-xl border-[#13C956] border-[1px]">
              PDF
            </span>{" "}
            Tools
          </h1>

          <p className="pt-5 font-semibold md:text-xl md:px-0 px-8 text-lg">
            Merge, Split, Compress, and Convert PDFs with Ease
          </p>

          <div className="flex flex-wrap items-center justify-center mt-3 md:gap-2 gap-1">
            <span className="bg-[#EBF7F7] rounded-full px-2 md:py-1 flex items-center justify-between md:text-sm text-[11px]">
              Ad Free
              <FaCheck className="w-4 h-4 ml-2 bg-[#09CE16] text-white rounded-full p-1" />
            </span>
            <span className="bg-[#EBF7F7] rounded-full px-2 md:py-1 flex items-center justify-between md:text-sm text-[11px]">
              100% Free
              <FaCheck className="w-4 h-4 ml-2 bg-[#09CE16] text-white rounded-full p-1" />
            </span>
            <span className="bg-[#EBF7F7] rounded-full px-2 md:py-1 flex items-center justify-between md:text-sm text-[11px] ">
              Secure
              <FaCheck className="w-4 h-4 ml-2 bg-[#09CE16] text-white rounded-full p-1" />
            </span>
            <span className="bg-[#EBF7F7] rounded-full px-2 md:py-1 flex items-center justify-between md:text-sm text-[11px] ">
              User-Friendly
              <FaCheck className="w-4 h-4 ml-2 bg-[#09CE16] text-white rounded-full p-1" />
            </span>
          </div>
          <div className="relative z-20 flex items-center justify-center mt-8 cursor-pointer">
            <Link
              to="tools"
              spy={true}
              smooth={true}
              offset={50}
              duration={500}
              className="bg-[#059C9C] py-2 md:py-3 px-5 rounded-full text-white font-semibold hover:bg-[#088A8A] text-sm md:text-base"
            >
              Get Started Now
            </Link>
            <a
              href="https://play.google.com/store/apps/details?id=com.pando.easydocuments"
              target="_blank"
              className="ml-3 cursor-pointer"
            >
              <img src={playStore} alt="playstore" className="h-12 " />
            </a>
          </div>

          <div className="mt-8 flex justify-center">
            <GoogleAds
              adClient="ca-pub-4272943927418478"
              adSlot="5389590955"
              adFormat="auto"
              fullWidthResponsive={true}
            />
          </div>

          {/* Hero image */}
          <img
            src={hero}
            alt="hero"
            className="relative 2xl:bottom-80 lg:bottom-72 md:bottom-52 sm:bottom-64 w-full z-10 pointer-events-none bottom-28"
          />

          <div className="relative w-full border-2 border-red-400 ">
            {/* cards container first*/}
            <div className="hidden md:flex md:flex-col z-20 absolute  cursor-default gap-6 2xl:left-0  xl:-left-6  2xl:bottom-[35rem] xl:bottom-[27rem] xxl:bottom-[32rem] lg:bottom-[29rem] sm:bottom-[22rem] lg:m-3  xl:gap-11 lg:gap-7 md:left-1 ">
              <div className="bg-white lg:rounded-2xl md:rounded-lg  shadow-sm text-left flex  items-center tilt-right1 xl:py-4 xl:px-5 lg:p-3  xl:w-[21rem] lg:w-[19rem] md:w-[13.5rem] md:p-1">
                <span className="bg-[#9747FF26] md:p-2 lg:rounded-xl lg:p-3 md:rounded-lg">
                  <img src={merge} alt="merge icon" />
                </span>
                <span className="ml-4">
                  <p className="font-semibold">Merge Pdf</p>
                  <p className="lg:text-sm md:text-[10px] leading-4">
                    Combine multiple files into one seamless PDF on the go
                  </p>
                </span>
              </div>
              <div className="bg-white lg:rounded-2xl md:rounded-lg  shadow-sm text-left flex  items-center tilt-right1 xl:py-4 xl:px-5 lg:p-3  xl:w-[21rem] lg:w-[19rem] md:w-[13.5rem] md:p-1">
                <span className="bg-[#EE334F26] lg:rounded-xl lg:p-3 md:p-2 md:rounded-lg">
                  <img src={rotate} alt="rotate icon" />
                </span>
                <span className="ml-4">
                  <p className="font-semibold">Rotate Pdf</p>
                  <p className="lg:text-sm md:text-[10px] leading-4">
                    Fix orientation issues by rotating PDFs effortlessly.
                  </p>
                </span>
              </div>
              <div className="bg-white lg:rounded-2xl md:rounded-lg  shadow-sm text-left flex  items-center tilt-right1 xl:py-4 xl:px-5 lg:p-3  xl:w-[21rem] lg:w-[19rem] md:w-[13.5rem] md:p-1">
                <span className="bg-[#CC16AB26] lg:rounded-xl lg:p-3 md:p-2 md:rounded-lg">
                  <img src={remove} alt="merge icon" />
                </span>
                <span className="ml-4">
                  <p className="font-semibold">Remove Pdf</p>
                  <p className="lg:text-sm md:text-[10px] leading-4">
                    Remove unnecessary pages from your PDFs in just a few
                    clicks.
                  </p>
                </span>
              </div>
            </div>

            {/* cards container second*/}
            <div className="hidden z-20 md:flex md:flex-col cursor-default absolute right-2 2xl:right-0 xl:-right-6  xl:gap-11 lg:gap-7  2xl:bottom-[35.9rem] xl:bottom-[28rem] xxl:bottom-[32.8rem] lg:bottom-[30.5rem] sm:bottom-[22rem] md:gap-5">
              <div className="bg-white lg:rounded-2xl md:rounded-lg shadow-sm text-left flex items-center tilt-right1 xl:py-4 xl:px-5 lg:p-3 xl:w-[21rem] lg:w-[19rem] md:w-52  md:p-1 sm:w-40">
                <span className="bg-[#0FBF1426] lg:rounded-xl lg:p-3 md:p-2 md:rounded-lg">
                  <img src={split} alt="merge icon" />
                </span>
                <span className="ml-4">
                  <p className="font-semibold">Split Pdf</p>
                  <p className="lg:text-sm md:text-[10px] leading-4">
                    Easily split large PDFs into separate, manageable files.
                  </p>
                </span>
              </div>

              <div className="bg-white lg:rounded-2xl md:rounded-lg shadow-sm text-left flex items-center tilt-right1 xl:py-4 xl:px-5 lg:p-3 xl:w-[21rem] lg:w-[19rem] md:w-52 md:p-1">
                <span className="bg-[#F8F2FF] lg:p-3 lg:rounded-xl md:p-2 md:rounded-lg">
                  <img src={compress} alt="rotate icon" />
                </span>
                <span className="ml-4">
                  <p className="font-semibold">Compress Pdf</p>
                  <p className="lg:text-sm md:text-[10px] leading-4">
                    Reduce file sizes without compromising quality.
                  </p>
                </span>
              </div>

              <div className="bg-white lg:rounded-2xl md:rounded-lg shadow-sm text-left flex items-center tilt-right1 xl:py-4 xl:px-5 lg:p-3 xl:w-[21rem] lg:w-[19rem] md:w-52 md:p-1">
                <span className="bg-[#7A980126] lg:rounded-xl lg:p-3 md:p-2 md:rounded-lg">
                  <img src={read} alt="merge icon" />
                </span>
                <span className="ml-4">
                  <p className="font-semibold">Read Pdf</p>
                  <p className="lg:text-sm md:text-[10px] md:leading-4">
                    Access and read your PDFs quickly from anywhere
                  </p>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
