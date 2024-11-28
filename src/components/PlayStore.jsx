import { NavLink } from "react-router-dom";
import gPlay from "../../public/assets/Gplay.svg";
import ipLeft from "../../public/assets/ipLeft.svg";
import ipRight from "../../public/assets/ipRight.svg";
import media from "../../public/assets/media.svg";
import stars from "../../public/assets/stars.svg";
import { analytics, logEvent } from "../Firebase";
import { useEffect } from "react";

const PlayStore = () => {
  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "playstore.web"); // Correct usage of logEvent
  }, []);
  return (
    <div className="w-full font-[inter] text-center ">
      <h3 className="text-center text-[2.1rem] font-bold pt-20 pb-2">
        Get the PDF Tools App
      </h3>
      <p className="text-[#727171]">
        Access all our tools right from your mobile device. <br /> Download now
        for free!
      </p>
      <div className="mt-14 flex flex-col md:flex-row justify-between mx-auto xl:w-[1180px] lg:mx-auto lg:gap-6 md:gap-3 xl:gap-8 w-full px-4 md:px-2 xl:px-0 ">
        {/* iphone and playStore card */}
        <div className="bg-[#F5FCFC] border-[#F1FBFF] border-[10px] px-8 pt-8 rounded-tl-3xl rounded-tr-3xl lg:w-[580px] md:flex flex-col items-center justify-center lg:h-auto md:h-[380px] h-auto transition-all duration-300 ease-in-out hover:bg-[radial-gradient(circle,#a3eaff_10%,#F5FCFC_60%)]  hidden w-1/2">
          <img src={gPlay} alt="" className="pb-8 mt-10 md:mt-[90px] lg:mt-0" />
          <div className="flex mx-auto relative xl:w-auto xl:gap-9 lg:gap-6 object-fit xl:left-1 lg:-left-28 lg:w-[12rem]  md:w-[9rem] md:right-[5.2rem] xl:right-[5.2rem] md:gap-5 group">
            <img
              src={ipRight}
              alt="iphone"
              className="transform transition-transform duration-500 group-hover:rotate-[9deg]"
            />
            <img
              src={ipLeft}
              alt="iphone"
              className="transform transition-transform duration-500 group-hover:-rotate-[9deg]"
            />
          </div>
        </div>

        {/* download card */}
        <div className="bg-[#F5FCFC] border-[#F1FBFF] border-[10px] p-8 md:p-5 rounded-tl-3xl rounded-tr-3xl text-left lg:h-[510px] lg:w-[580px] md:h-[380px] h-auto w-full md:w-1/2">
          <h3 className="text-3xl md:text-4xl font-medium lg:pt-2 md:pt-0">
            Get the PDF App
          </h3>
          <p className="text-[#727171] py-5 text-sm md:text-base md:text-[10px]">
            Access all our tools right from your mobile device.
          </p>
          <div className="my-1 lg:my-5 flex flex-col sm:flex-row items-center gap-3">
            <NavLink
              to="https://play.google.com/store/apps/details?id=com.pando.easydocuments"
              target="_blank"
              className="py-3 px-5 lg:py-4 xl:py-5 xl:px-10 bg-[#0CA3A9] hover:bg-[#088A8A] rounded-full text-white xl:text-lg text-[12px]"
            >
              Download Now
            </NavLink>
            <img
              src={media}
              alt="media"
              className="w-full sm:w-36 xl:w-64 lg:w-56 mt-4 md:mt-0"
            />
          </div>
          <p className="m-3 lg:m-4 lg:mt-10 ">Download Reviews</p>
          <div className="bg-white rounded-2xl py-4 md:px-5 px-2 flex gap-5 items-center">
            <p className="text-[#3F8F8F] bg-[#BAE2E2] rounded-full flex justify-center items-center text-xl md:text-5xl w-10 h-10 md:w-20 md:h-20 ">
              S
            </p>

            <div>
              <p className="text-xs lg:text-base">
                The PDF Tools App is a lifesaver!
              </p>
              <span className="flex gap-3 items-center">
                <img src={stars} alt="stars" />
                <p className="text-[#727171] text-[10px] lg:text-sm">
                  August 15, 2024
                </p>
              </span>
              <p className="text-[#727171] mt-2 text-[10px] lg:text-sm">
                An incredibly convenient and user-friendly app that handles all
                my PDF needs
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayStore;
