import React from "react";

const UploadFile = () => {
  const handleFileChange = () => {};

  const onChooseFileClick = () => {};

  return (
    <div className="w-full">
      <div className=" text-center mx-auto shadow-md px-5 py-40 border w-96 rounded-3xl bg-white">
        <input
          type="file"
          id="file-input"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          onClick={onChooseFileClick}
          className="bg-[#44B7BC] hover:bg-[#30aab1] mt-5 text-white font-semibold py-3 px-8 rounded-full mb-5 "
        >
          Select File
        </button>

        <p>
          Drag and drop files directly into the <br /> box to upload.
        </p>
      </div>
    </div>
  );
};

export default UploadFile;
