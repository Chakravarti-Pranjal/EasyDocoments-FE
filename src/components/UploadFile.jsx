import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import axios from "axios";
import { GoPlus } from "react-icons/go";
import Loader from "./Loader";
import { pdfjs } from "react-pdf";
import { analytics, logEvent } from "../Firebase";

// Set up pdfjs worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;

const UploadFile = ({ onFilesSelected, useIcon, tool }) => {
  const [loading, setLoading] = useState(false);

  const checkProtectedPDF = async (file) => {
    try {
      const data = new Uint8Array(await file.arrayBuffer());
      const pdf = await pdfjs.getDocument({ data }).promise;
      return false; // File is not password-protected
    } catch (error) {
      if (error.name === "PasswordException") {
        return true; // File is password-protected
      }
      throw error; // Some other error occurred
    }
  };

  const decryptProtectedPDF = async (file, password) => {
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("password", password);

      const response = await axios.post(
        "https://conversion.surveypathshala.com/decrypt_pdf",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          responseType: "blob",
        }
      );
      return response.data; // Decrypted PDF blob
    } catch (error) {
      console.error("Error during decryption:", error);
      toastr.error(
        "Decryption failed. Please check the password and try again."
      );
      return null;
    }
  };

  const handleFileChange = async (files) => {
    if (!files || files.length === 0) return;

    const processedFiles = [];

    for (const file of files) {
      if (file.type !== "application/pdf") {
        toastr.error("Please select only PDF files.");
        continue;
      }

      const isProtected = await checkProtectedPDF(file);
      if (isProtected) {
        const userPassword = prompt(
          "This file is protected. Please enter the password:"
        );

        if (userPassword) {
          setLoading(true); // Show loader after password is entered
          const decryptedFile = await decryptProtectedPDF(file, userPassword);
          if (decryptedFile) {
            processedFiles.push(
              new File([decryptedFile], file.name, { type: "application/pdf" })
            );
          }
          setLoading(false); // Hide loader after decryption is done
        } else {
          toastr.error("No password entered. File will not be uploaded.");
        }
      } else {
        processedFiles.push(file);
      }
    }

    if (processedFiles.length > 0) {
      onFilesSelected(processedFiles);
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    handleFileChange(files);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const onChooseFileClick = () => {
    const fileInput = document.getElementById("file-input");
    if (fileInput) {
      fileInput.click();
    }
  };

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "uploadFile.web"); // Correct usage of logEvent
  }, []);

  return (
    <>
      {loading ? (
        <div className=" h-[400px] inset-0 flex items-center justify-center bg-opacity-50 z-50">
          <Loader />
        </div>
      ) : (
        <div
          className={`text-center mx-auto shadow-md px-5 py-24 md:py-40 md:w-96 w-[18rem]  rounded-3xl bg-white
          ${
            useIcon
              ? " w-[280px] h-[355px] flex justify-center items-center rounded-lg "
              : ""
          }`}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={onChooseFileClick}
        >
          <input
            type="file"
            id="file-input"
            accept="application/pdf"
            multiple // Allow multiple file selection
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
                Select Files
              </button>
              <p>
                Drag and drop files directly into the{" "}
                <br className="hidden md:block" /> box to upload.
              </p>
            </>
          )}
        </div>
      )}
    </>
  );
};

UploadFile.propTypes = {
  onFilesSelected: PropTypes.func.isRequired,
  useIcon: PropTypes.bool,
  tool: PropTypes.string.isRequired,
};

export default UploadFile;
