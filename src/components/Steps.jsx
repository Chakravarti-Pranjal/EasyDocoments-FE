import React from "react";

const Steps = () => {
  return (
    <div className="w-full ">
      <div className=" mx-auto text-center pt-28 pb-20 font-[inter] lg:w-[1080px]">
        <h2 className="text-4xl font-bold pb-3 ">How It Works</h2>
        <p className="text-[#727171]">
          Merge, Split, Compress, and Convert PDFs with Ease
        </p>

        <div className="mt-20 text-left flex  items-center justify-between md:mx-10 md:gap-8  lg:mx-auto lg:gap-0">
          <div className="bg-[#059c9c09] border p-5 rounded-3xl border-[#059C9C21] lg:w-80">
            <div className="bg-[#059C9C14] border-4 border-white px-10 lg:py-28 md:py-20 rounded-3xl mb-4"></div>
            <span className="text-sm text-[#908E8E]">Step 1:</span>
            <h3 className="text-xl font-medium py-2">Upload Your PDF</h3>
            <p className="text-sm text-[#908E8E]">
              Drag and drop your PDF or select it <br /> from your device.
            </p>
          </div>
          <div className="bg-[#059c9c09] border p-5 rounded-3xl border-[#059C9C21] lg:w-80">
            <div className="bg-[#059C9C14] border-4 border-white px-10 lg:py-28 md:py-20 rounded-3xl mb-4"></div>
            <span className="text-sm text-[#908E8E]">Step 2:</span>
            <h3 className="text-xl font-medium py-2">Make Edits</h3>
            <p className="text-sm text-[#908E8E]">
              Edit text, images, or add annotations <br /> using our intuitive
              tools.
            </p>
          </div>
          <div className="bg-[#059c9c09] border p-5 rounded-3xl border-[#059C9C21] lg:w-80">
            <div className="bg-[#059C9C14] border-4 border-white px-10 lg:py-28 md:py-20 rounded-3xl mb-4"></div>
            <span className="text-sm text-[#908E8E]">Step 1:</span>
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
