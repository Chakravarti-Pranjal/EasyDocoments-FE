import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import Loader from "../components/Loader";
import axios from "axios";
import { PDFDocument } from "pdf-lib";
import { analytics, logEvent } from "../Firebase";
import { GoPlus } from "react-icons/go"; // Importing the icon

const ValidatedFileInput = ({ onFilesSelected, tool }) => {
  const [loading, setLoading] = useState(false); // Initialize loading state

  const handleFileChange = async (event) => {
    const selectedFile = event.target.files[0];

    if (!selectedFile) return;

    if (selectedFile.type !== "application/pdf") {
      toastr.error("Please select only PDF files.");
      event.target.value = null;
      return;
    }

    try {
      // Convert file to ArrayBuffer
      const fileArrayBuffer = await selectedFile.arrayBuffer();

      // Create a Blob from the fileArrayBuffer to check if the PDF is encrypted
      const fileBlob = new Blob([fileArrayBuffer], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(fileBlob);
      const pdfResponse = await fetch(pdfUrl);
      const pdfText = await pdfResponse.text();
      URL.revokeObjectURL(pdfUrl);

      // Check for encryption
      if (pdfText.includes("/Encrypt")) {
        const userPassword = prompt(
          "This PDF is password-protected. Please enter the password:"
        );

        if (!userPassword) {
          toastr.error("Password not provided. File upload cancelled.");
          event.target.value = null;
          return;
        }

        // Show loader before API call
        setLoading(true);

        // Prepare form data for the API request
        const formData = new FormData();
        formData.append("file", selectedFile);
        formData.append("password", userPassword);

        try {
          // Send the file and password to the API for decryption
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

          // Convert the decrypted response to an ArrayBuffer
          const decryptedArrayBuffer = await response.data.arrayBuffer();

          // Load the decrypted PDF
          const decryptedPdfDoc = await PDFDocument.load(decryptedArrayBuffer);
          const pageCount = decryptedPdfDoc.getPageCount();

          // Ensure the document has more than one page if specific tools are used
          if (tool === "/split" || tool === "/remove" || tool === "/reorder") {
            if (pageCount <= 1) {
              toastr.error("Please select a PDF with more than one page.");
              event.target.value = null;
              return;
            }
          }

          // Process the decrypted PDF file
          onFilesSelected(
            new Blob([decryptedArrayBuffer], { type: "application/pdf" })
          );
        } catch (apiError) {
          console.error(
            "API decryption failed:",
            apiError.response || apiError
          );
          toastr.error("Your Password is wrong. Please try again!");
          event.target.value = null;
          return;
        } finally {
          // Hide loader after API call
          setLoading(false);
        }
      } else {
        // If the PDF is not encrypted, load it to check page count
        const pdfDoc = await PDFDocument.load(fileArrayBuffer);
        const pageCount = pdfDoc.getPageCount();

        // Ensure the document has more than one page if specific tools are used
        if (tool === "/split" || tool === "/remove" || tool === "/reorder") {
          if (pageCount <= 1) {
            toastr.info("Please select a PDF with more than one page.");
            event.target.value = null;
            return;
          }
        }

        // Proceed with the normal flow for non-encrypted PDFs
        onFilesSelected(selectedFile);
      }
    } catch (error) {
      console.error("Error processing file:", error);
      toastr.error("Failed to process the PDF file. Please try again.");
    } finally {
      event.target.value = null;
      setLoading(false); // Ensure loader is hidden in case of any error
    }
  };

  const onChooseFileClick = () => {
    const fileInput = document.getElementById("file-input");
    if (fileInput) {
      fileInput.click();
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    handleFileChange({ target: { files } });
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "validation.web"); // Correct usage of logEvent
  }, []);

  return (
    <>
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-900 bg-opacity-50 z-50">
          <Loader />
        </div>
      )}
      <div
        className="text-center mx-auto shadow-md px-5 py-40 md:w-96 w-[21.6rem] rounded-3xl bg-white"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={onChooseFileClick}
      >
        <input
          type="file"
          id="file-input"
          accept="application/pdf"
          onChange={handleFileChange}
          className="hidden"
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

ValidatedFileInput.propTypes = {
  onFilesSelected: PropTypes.func.isRequired,
  tool: PropTypes.string.isRequired,
};

export default ValidatedFileInput;
