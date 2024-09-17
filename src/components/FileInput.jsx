import React, { useRef, useState } from "react";
import PropTypes from "prop-types";
import axios from "axios";
import { GoPlus } from "react-icons/go";
import { pdfjs } from "react-pdf";
// import Loader from "./Loader";

// Set up pdfjs worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

const FileInput = ({ onFilesSelected, useIcon }) => {
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef(null);
  const [password, setPassword] = useState("");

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
        "https://feasibility.azurewebsites.net/decrypt_pdf",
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
      alert("Decryption failed. Please check the password and try again.");
      return null;
    }
  };

  const handleFileChange = async (event) => {
    const files = Array.from(event.target.files);
    const pdfFiles = files.filter((file) => file.type === "application/pdf");

    if (pdfFiles.length !== files.length) {
      alert("Please select only PDF files.");
      event.target.value = null; // Reset file input
      return;
    }

    const decryptedFiles = [];

    for (const file of pdfFiles) {
      const isProtected = await checkProtectedPDF(file);
      if (isProtected) {
        const userPassword = prompt(
          "This file is protected. Please enter the password:"
        );

        if (userPassword) {
          setPassword(userPassword);
          setLoading(true); // Show loader after password is entered
          const decryptedFile = await decryptProtectedPDF(file, userPassword);
          if (decryptedFile) {
            decryptedFiles.push(
              new File([decryptedFile], file.name, { type: "application/pdf" })
            );
          }
          setLoading(false); // Hide loader after decryption is done
        } else {
          alert("No password entered. File will not be uploaded.");
        }
      } else {
        decryptedFiles.push(file);
      }
    }

    if (decryptedFiles.length > 0) {
      onFilesSelected(decryptedFiles);
    }

    event.target.value = null; // Reset file input to allow selecting the same file again
  };

  const onChooseFileClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  return (
    <>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          {/* <Loader /> */}
        </div>
      )}
      <input
        type="file"
        accept="application/pdf"
        multiple
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />
      <button
        onClick={onChooseFileClick}
        className={`bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3 px-3 sm:mt-6 mt-5 flex items-center ${
          useIcon ? "text-4xl p-4 rounded-full" : "rounded"
        }`}
      >
        {useIcon ? <GoPlus /> : "Choose Files"}
      </button>
    </>
  );
};

FileInput.propTypes = {
  onFilesSelected: PropTypes.func.isRequired,
  useIcon: PropTypes.bool,
};

export default FileInput;
