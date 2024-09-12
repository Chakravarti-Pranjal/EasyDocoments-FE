import React from "react";
import { FaCheck } from "react-icons/fa";
import { NavLink } from "react-router-dom";
import playStore from "../assets/playStore.svg";
import hero from "../assets/hero.png";
import merge from "../assets/merge.svg";
import rotate from "../assets/rotate.svg";
import remove from "../assets/remove.svg";
import compress from "../assets/compress.svg";
import split from "../assets/split.svg";
import read from "../assets/read.svg";

const Hero = () => {
  return (
    <div className="w-full bg-[#F8FEFE] 2xl:h-[63rem] lg:h-[55rem] lg:pt-16 md:pt-10 overflow-hidden">
      <div className="2xl:w-[1280px] lg:w-[1080px] mx-auto text-center leading-[33px] ">
        <h1 className=" font-bold lg:text-7xl text-6xl  ">
          All-in-One{" "}
          <span className=" bg-[#DFFAE1] px-3 rounded-xl border-[#13C956] border-[1px]">
            PDF
          </span>{" "}
          Tools
        </h1>

        <p className="pt-5 font-semibold text-xl">
          Mege, Split, Compress, and Convert PDFs with Ease
        </p>

        <div className="flex items-center justify-center mt-3 gap-2">
          <span className="bg-[#EBF7F7] rounded-full px-2 py-1 flex items-center justify-between text-sm ">
            Ad Free
            <FaCheck className="w-4 h-4 ml-2 bg-[#09CE16] text-white rounded-full p-1" />
          </span>
          <span className="bg-[#EBF7F7] rounded-full px-2 py-1 flex items-center justify-between text-sm ">
            100% Free
            <FaCheck className="w-4 h-4 ml-2 bg-[#09CE16] text-white rounded-full p-1" />
          </span>
          <span className="bg-[#EBF7F7] rounded-full px-2 py-1 flex items-center justify-between text-sm ">
            Secure
            <FaCheck className="w-4 h-4 ml-2 bg-[#09CE16] text-white rounded-full p-1" />
          </span>
          <span className="bg-[#EBF7F7] rounded-full px-2 py-1 flex items-center justify-between text-sm ">
            User-Friendly
            <FaCheck className="w-4 h-4 ml-2 bg-[#09CE16] text-white rounded-full p-1" />
          </span>
        </div>
        <div className="flex items-center justify-center mt-8">
          <button className="bg-[#059C9C] py-2 px-5 rounded-full text-white font-semibold  hover:bg-[#088A8A]">
            Get Started Now
          </button>
          <button className="ml-3">
            <NavLink
              to="https://play.google.com/store/apps/details?id=com.pando.easydocuments"
              target="_blank"
            >
              <img src={playStore} alt="playstore" className="h-12 " />
            </NavLink>
          </button>
        </div>

        {/* Hero image */}
        <img
          src={hero}
          alt="hero"
          className="relative 2xl:bottom-80 lg:bottom-72 md:bottom-52"
        />

        {/* cards */}
        <div className="flex flex-col relative  cursor-default gap-7 2xl:bottom-[60rem] 2xl:right-0 lg:bottom-[52rem] lg:right-[1.5rem] lg:gap-11 md:bottom-[40rem]  ">
          <div className="bg-white rounded-2xl  shadow-xl text-left flex  items-center w-72 py-2 tilt-right1 lg:py-4 lg:px-5 lg:w-[21rem] ">
            <span className="bg-[#9747FF26] p-2 lg:rounded-xl lg:p-4 rounded-lg">
              <img src={merge} alt="merge icon" />
            </span>
            <span className="ml-4">
              <p className="font-semibold">Merge Pdf</p>
              <p className="text-sm">
                Combine multiple files into one <br /> seamless PDF on the go
              </p>
            </span>
          </div>
          <div className="bg-white rounded-2xl shadow-xl py-2 w-72 text-left flex  items-center tilt-right2 lg:py-4 lg:px-5 lg:w-[21rem] ">
            <span className="bg-[#EE334F26] p-4 rounded-xl">
              <img src={rotate} alt="rotate icon" />
            </span>
            <span className="ml-4">
              <p className="font-semibold">Rotate Pdf</p>
              <p className="text-sm">
                Combine multiple files into one <br /> seamless PDF on the go
              </p>
            </span>
          </div>
          <div className="bg-white rounded-2xl py-2 w-72 shadow-xl text-left flex  items-center tilt-right2 lg:py-4 lg:px-5 lg:w-[21rem] ">
            <span className="bg-[#CC16AB26] p-4 rounded-xl">
              <img src={remove} alt="merge icon" />
            </span>
            <span className="ml-4">
              <p className="font-semibold">Remove Pdf</p>
              <p className="text-sm">
                Combine multiple files into one <br /> seamless PDF on the go
              </p>
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-11 relative  cursor-default 2xl:bottom-[85rem] 2xl:left-[59rem] lg:bottom-[77.4rem] lg:left-[48.5rem]">
          <div className="bg-white rounded-2xl py-4 px-5 shadow-xl w-[21rem] text-left flex  items-center tilt-left1">
            <span className="bg-[#0FBF1426] p-4 rounded-xl">
              <img src={split} alt="merge icon" />
            </span>
            <span className="ml-4">
              <p className="font-semibold">Split Pdf</p>
              <p className="text-sm">
                Combine multiple files into one <br /> seamless PDF on the go
              </p>
            </span>
          </div>
          <div className="bg-white rounded-2xl py-4 px-5 shadow-xl w-[21rem] text-left flex  items-center tilt-left1">
            <span className="bg-[#F8F2FF] p-4 rounded-xl">
              <img src={compress} alt="rotate icon" />
            </span>
            <span className="ml-4">
              <p className="font-semibold">Compress Pdf</p>
              <p className="text-sm">
                Combine multiple files into one <br /> seamless PDF on the go
              </p>
            </span>
          </div>
          <div className="bg-white rounded-2xl py-4 px-5 shadow-xl w-[21rem] text-left flex  items-center tilt-left1">
            <span className="bg-[#7A980126] p-4 rounded-xl">
              <img src={read} alt="merge icon" />
            </span>
            <span className="ml-4">
              <p className="font-semibold">Read Pdf</p>
              <p className="text-sm">
                Combine multiple files into one <br /> seamless PDF on the go
              </p>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
