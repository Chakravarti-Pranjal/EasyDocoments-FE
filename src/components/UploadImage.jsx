import React, { useState, useEffect } from "react";
import Loader from "./Loader";
import { GoPlus } from "react-icons/go";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { analytics, logEvent } from "../Firebase";

const UploadImage = ({ onFilesSelected, useIcon }) => {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "uploadimage.web"); // Correct usage of logEvent
  }, []);

  const handleFile = async (files) => {
    if (!files || files.length === 0) return;

    const processedFiles = [];
    const validImageTypes = ["image/jpeg", "image/png", "image/jpg"];

    for (const file of files) {
      // Handle image uploads for the /upload-image route
      if (validImageTypes.includes(file.type)) {
        processedFiles.push(file);
      } else {
        toastr.error("Please select only image files (jpeg, png, jpg).");
        continue;
      }
    }

    if (processedFiles.length > 0) {
      onFilesSelected(processedFiles); // Callback with the selected files
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    handleFile(files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const onChooseFileClick = () => {
    document.getElementById("file-input").click(); // Simulate file input click
  };

  const handleFileChange = (files) => {
    setLoading(true);
    handleFile(files);
    setLoading(false);
  };

  return (
    <>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <Loader />
        </div>
      )}
      <div
        className={`text-center mx-auto shadow-md px-5 py-40 md:w-96 w-[21.6rem] rounded-3xl bg-white
        ${
          useIcon
            ? " w-[280px]  flex justify-center items-center rounded-lg "
            : ""
        }`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={onChooseFileClick}
      >
        <input
          type="file"
          id="file-input"
          multiple // Allow multiple file selection
          accept="image/jpeg, image/png, image/jpg" // Only allow images
          onChange={(event) => handleFileChange(event.target.files)}
          className="hidden"
        />
        {useIcon ? (
          <div className="text-4xl rounded-full p-4 bg-[#0CA3A9] text-white hover:bg-[#30aab1]">
            <GoPlus />
          </div>
        ) : (
          <>
            <button className="bg-[#44B7BC] hover:bg-[#30aab1] mt-5 text-white font-semibold py-3 px-16 rounded-full mb-5">
              Select Images
            </button>
            <p>
              Drag and drop files directly into the <br /> box to upload.
            </p>
          </>
        )}
      </div>
    </>
  );
};

export default UploadImage;
