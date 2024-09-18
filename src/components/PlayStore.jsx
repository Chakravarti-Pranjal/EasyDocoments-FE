import { NavLink } from "react-router-dom";
import gPlay from "../../public/assets/Gplay.svg";
import ipLeft from "../../public/assets/ipLeft.svg";
import ipRight from "../../public/assets/ipRight.svg";
import media from "../../public/assets/media.svg";
import stars from "../../public/assets/stars.svg";

const PlayStore = () => {
  return (
    <div className="w-full font-[inter] text-center ">
      <h3 className="text-center text-[2.1rem] font-bold pt-20 pb-2">
        Get the PDF Tools App
      </h3>
      <p className="text-[#727171]">
        Access all our tools right from your mobile device. <br /> Download now
        for free!
      </p>
      <div className="mt-14  flex justify-between mx-auto lg:w-[1180px] lg:mx-auto lg:gap-5 md:gap-3 md:w-[60vh]">
        {/* iphone and playStore card */}
        <div className="bg-[#F5FCFC] border-[#F1FBFF] border-[10px] px-8 pt-8 rounded-tl-3xl rounded-tr-3xl lg:w-[580px] flex flex-col items-center justify-center lg:h-auto md:h-[380px] transition-all duration-300 ease-in-out hover:bg-[radial-gradient(circle,#a3eaff_10%,#F5FCFC_60%)] ">
          <img src={gPlay} alt="" className="pb-8 md:mt-[90px] lg:mt-0" />
          <div className="flex mx-auto relative lg:w-auto lg:gap-9 lg:left-1 md:w-[9.2rem] md:right-[5.2rem] md:gap-5 group ">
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
        <div className="bg-[#F5FCFC] border-[#F1FBFF] border-[10px] lg:p-8 md:p-5 rounded-tl-3xl rounded-tr-3xl text-left lg:h-[510px] lg:w-[580px] md:h-[380px] ">
          <h3 className="text-4xl font-medium lg:pt-2 md:pt-0">
            Get the PDF App
          </h3>
          <p className="text-[#727171] lg:py-5 md:py-2 md:tex-sm lg:text-base">
            Access all our tools right from your <br /> mobile device.
          </p>
          <div className="my-5 flex items-center gap-3">
            <NavLink
              to="https://play.google.com/store/apps/details?id=com.pando.easydocuments"
              target="_blank"
              className=" lg:py-5 lg:px-10 md:px-3  md:py-2 bg-[#0CA3A9] hover:bg-[#088A8A] rounded-full text-white text-lg"
            >
              Download Now
            </NavLink>
            <img src={media} alt="media" className="lg:w-64 md:w-36" />
          </div>
          <p className="lg:mt-10 lg:mb-6 md:my-4">Download Reviews</p>
          <div className="bg-white rounded-2xl lg:py-4 lg:px-5 md:p-2 flex gap-5 items-center">
            <p className="text-[#3F8F8F] bg-[#BAE2E2] rounded-full p-4 w-20 h-20 flex justify-center items-center text-5xl ">
              S
            </p>
            <div>
              <p className="lg:text-base md:text-[12px]">
                The PDF Tools App is a lifesaver!
              </p>
              <span className="flex gap-3 items-center">
                <img src={stars} alt="stars" className="" />
                <p className="text-[#727171] lg:text-sm md:text-[9px]">
                  August 15, 2024
                </p>
              </span>
              <p className="text-[#727171] lg:text-sm mt-2 md:text-[7px]">
                An incredibly convenient and user-friendly <br /> app that
                handles all my PDF needs{" "}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayStore;
