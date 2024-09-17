import React, { useState } from "react";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import axios from "axios";
import { PDFDocument } from "pdf-lib";
import { GoPlus } from "react-icons/go";

const UploadFile = ({ onFilesSelected, useIcon, tool }) => {
  const [loading, setLoading] = useState(false);

  const handleFileChange = async (file) => {
    if (!file) return;

    if (file.type !== "application/pdf") {
      toastr.error("Please select only PDF files.");
      return;
    }

    try {
      // Convert file to ArrayBuffer
      const fileArrayBuffer = await file.arrayBuffer();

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
          return;
        }

        // Show loader before API call
        setLoading(true);

        // Prepare form data for the API request
        const formData = new FormData();
        formData.append("file", file);
        formData.append("password", userPassword);

        try {
          // Send the file and password to the API for decryption
          const response = await axios.post(
            "https://feasibility.azurewebsites.net//decrypt_pdf",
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
            return;
          }
        }

        // Proceed with the normal flow for non-encrypted PDFs
        onFilesSelected([file]);
      }
    } catch (error) {
      console.error("Error processing file:", error);
      toastr.error("Failed to process the PDF file. Please try again.");
    } finally {
      setLoading(false); // Ensure loader is hidden in case of any error
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    handleFileChange(file);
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

  return (
    <div className="w-full">
      <div
        className={`text-center mx-auto shadow-md px-5 py-40  w-96 rounded-3xl bg-white
          ${
            useIcon ? " w-auto flex justify-center items-center rounded-lg" : ""
          } `}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={onChooseFileClick}
      >
        <input
          type="file"
          id="file-input"
          accept="application/pdf"
          onChange={(event) => handleFileChange(event.target.files[0])}
          className="hidden"
        />
        {useIcon ? (
          <div className="text-4xl rounded-full p-4 bg-[#44B7BC] text-white hover:bg-[#30aab1]">
            <GoPlus />{" "}
          </div>
        ) : (
          <>
            <button className="bg-[#44B7BC] hover:bg-[#30aab1] mt-5 text-white font-semibold py-3 px-16 rounded-full mb-5">
              Select File
            </button>
            <p>
              Drag and drop files directly into the <br /> box to upload.
            </p>
          </>
        )}
      </div>
    </div>
  );
};

// UploadFile.propTypes = {
//   onFilesSelected: PropTypes.func.isRequired,
//   useIcon: PropTypes.bool,
//   tool: PropTypes.string.isRequired,
// };

export default UploadFile;
