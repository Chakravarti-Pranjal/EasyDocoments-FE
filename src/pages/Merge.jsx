import React from "react";
import UploadFile from "../components/UploadFile";

const Merge = () => {
  return (
    <div className="w-full bg-[#EFEFEF] py-10">
      <div className="mx-auto text-center mb-10">
        <h2 className="text-5xl font-bold text-[#3F3F3F]">
          Merge your PDF for free
        </h2>
        <p className="leading-8 mt-9 text-lg">
          Merge your PDFs for free, on the fly with our PDF merging tool.
          Combine multiple PDFs <br /> into one seamless document and download
          instantly
        </p>
      </div>
      <UploadFile />
    </div>
  );
};

export default Merge;
