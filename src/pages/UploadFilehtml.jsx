import React, { useState, useEffect } from "react";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { PDFDocument } from "pdf-lib";
// import { GoPlus } from "react-icons/go";
import PropTypes from "prop-types";
import Loader from "../components/Loader";
// Importing the icon

const uploadFilehtml = ({ onFilesSelected }) => {
  const [loading, setLoading] = useState(false); // Initialize loading state

  const handleFileChange = async (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "text/html") {
      toastr.error("Please select only HTML files.");
      event.target.value = null; // Clear input
      return;
    }

    setLoading(true); // Start loading
    try {
      const fileText = await selectedFile.text(); // Read the HTML file content

      // Here you can perform any additional checks or modifications if needed
      // For example, you could sanitize the HTML content

      // Trigger the onFilesSelected callback with the raw HTML text
      onFilesSelected(fileText);
    } catch (error) {
      console.error("Error processing file:", error);
      toastr.error("Failed to process the HTML file. Please try again.");
    } finally {
      event.target.value = null; // Clear the input value
      setLoading(false); // Stop loading
    }
  };

  const onChooseFileClick = () => {
    const fileInput = document.getElementById("file-input");
    if (fileInput) {
      fileInput.click(); // Trigger file input click
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    handleFileChange({ target: { files } }); // Handle dropped files
  };

  const handleDragOver = (event) => {
    event.preventDefault(); // Prevent default behavior
  };

  return (
    <>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <Loader /> {/* Loader while processing */}
        </div>
      )}
      <div
        className="text-center mx-auto shadow-md px-5 py-40 me:w-96 w-[21.6rem] rounded-3xl bg-white"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={onChooseFileClick}
      >
        <input
          type="file"
          id="file-input"
          accept=".html"
          onChange={handleFileChange}
          className="hidden" // Hide the input
        />
        <button className="bg-[#44B7BC] hover:bg-[#30aab1] mt-5 text-white font-semibold py-3 px-16 rounded-full mb-5">
          Select Files
        </button>
        <p>
          Drag and drop files directly into the <br /> box to upload.
        </p>
      </div>
    </>
  );
};

uploadFilehtml.propTypes = {
  onFilesSelected: PropTypes.func.isRequired, // Expecting a callback for when files are selected
};

export default uploadFilehtml;
