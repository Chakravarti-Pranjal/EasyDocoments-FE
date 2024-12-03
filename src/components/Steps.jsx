import React from "react";
import step1 from "../../public/assets/step1.svg";
import step2 from "../../public/assets/step2.svg";
import step3 from "../../public/assets/step3.svg";
import { analytics, logEvent } from "../Firebase";
import { useEffect } from "react";

const Steps = () => {
  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "step.web"); // Correct usage of logEvent
  }, []);
  return (
    <div className="w-full ">
      <div className=" mx-auto text-center pt-28 pb-20 font-[inter] xl:w-[1080px] lg:w-[1024px] px-3 ">
        <h2 className="text-4xl font-bold pb-3 ">How It Works</h2>
        <p className="text-[#727171] md:px-0 px-10">
          Merge, Split, Compress, and Convert PDFs with Ease
        </p>

        <div className="mt-20 text-left flex flex-col sm:flex-row  items-center justify-between mx-10 gap-8 sm:gap-5  sm:mx-auto lg:gap-0 ">
          <div className="bg-[#059c9c09] border p-5 rounded-3xl border-[#059C9C21] lg:w-80 md:w-96">
            <div className="bg-[#059C9C14] border-4 border-white px-8 lg:py-10 md:py-8 rounded-3xl mb-4">
              <img src={step1} alt="" />
            </div>
            <span className="text-sm text-[#908E8E]">Step 1:</span>
            <h3 className="text-xl font-medium py-2">Upload Your PDF</h3>
            <p className="text-sm text-[#908E8E]">
              Drag and drop your PDF or select it <br /> from your device.
            </p>
          </div>
          <div className="bg-[#059c9c09] border p-5 rounded-3xl border-[#059C9C21] lg:w-80 md:w-96">
            <div className="bg-[#059C9C14] border-4 border-white px-8 lg:py-10 md:py-8 rounded-3xl mb-4">
              <img src={step2} alt="" />
            </div>
            <span className="text-sm text-[#908E8E]">Step 2:</span>
            <h3 className="text-xl font-medium py-2">Make Edits</h3>
            <p className="text-sm text-[#908E8E]">
              Edit text, images, or add annotations <br /> using our intuitive
              tools.
            </p>
          </div>
          <div className="bg-[#059c9c09] border p-5 rounded-3xl border-[#059C9C21] lg:w-80 md:w-96">
            <div className="bg-[#059C9C14] border-4 border-white px-8 lg:py-10 md:py-8 rounded-3xl mb-4">
              <img src={step3} alt="" />
            </div>
            <span className="text-sm text-[#908E8E]">Step 3:</span>
            <h3 className="text-xl font-medium py-2"> Save & Download</h3>
            <p className="text-sm text-[#908E8E]">
              Once done, save your edited PDF and <br /> download it to your
              device.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Steps;
