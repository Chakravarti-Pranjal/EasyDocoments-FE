import { NavLink } from "react-router-dom";
import gPlay from "../assets/Gplay.svg";
import ipLeft from "../assets/ipLeft.png";
import ipRight from "../assets/ipRight.png";
import media from "../assets/media.svg";
import stars from "../assets/stars.svg";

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
      <div className="mt-14  flex justify-between mx-auto lg:w-[1180px] lg:mx-auto md:gap-5 md:w-[60vh]">
        {/* iphone and playStore card */}
        <div className="bg-[#F5FCFC] border-[#F1FBFF] border-[10px] px-8 pt-8 rounded-tl-3xl rounded-tr-3xl lg:w-[580px] flex flex-col items-center justify-center">
          <img src={gPlay} alt="" className="pb-8" />
          <div className="flex gap-10 mx-auto relative right-32 lg:-bottom-2 lg:h-[370px] lg:w-56  md:w-10">
            <img src={ipRight} alt="" />
            <img src={ipLeft} alt="" />
          </div>
        </div>

        {/* download card */}
        <div className="bg-[#F5FCFC] border-[#F1FBFF] border-[10px] p-8 rounded-tl-3xl rounded-tr-3xl text-left lg:h-[510px] lg:w-[580px] ">
          <h3 className="text-4xl font-medium pt-2">Get the PDF App</h3>
          <p className="text-[#727171] py-5 md:tex-sm lg:text-base">
            Access all our tools right from your <br /> mobile device.
          </p>
          <div className="my-5 flex items-center gap-3">
            <NavLink
              to="https://play.google.com/store/apps/details?id=com.pando.easydocuments"
              target="_blank"
              className=" py-5 px-10 bg-[#0CA3A9] hover:bg-[#088A8A] rounded-full text-white text-lg"
            >
              Download Now
            </NavLink>
            <img src={media} alt="" />
          </div>
          <p className="mt-10 mb-6">Download Reviews</p>
          <div className="bg-white rounded-2xl py-4 px-5 flex gap-5 items-center">
            <p className="text-[#3F8F8F] bg-[#BAE2E2] rounded-full p-4 w-20 h-20 flex justify-center items-center text-5xl ">
              S
            </p>
            <div>
              <p>The PDF Tools App is a lifesaver!</p>
              <span className="flex gap-3 ">
                <img src={stars} alt="" />
                <p className="text-[#727171] text-sm">August 15, 2024</p>
              </span>
              <p className="text-[#727171] text-sm mt-2">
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
