import React, { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import UploadFile from "../components/UploadFile";
import Loader from "../components/Loader";
import axios from "axios";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEye, faEyeSlash } from "@fortawesome/free-solid-svg-icons";
import { analytics, logEvent } from "../Firebase";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

const ProtectPdf = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [fileName, setFileName] = useState(""); // State to store the file name
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [showPreview, setShowPreview] = useState(false); // State to control preview visibility
  const [numPages, setNumPages] = useState(null); // State to store number of pages

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [passwordVisible, setPasswordVisible] = useState(false);
  const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    logEvent(analytics, "protactedpage.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  const handleFileSelected = (selectedFile) => {
    if (selectedFile.length > 1) {
      toastr.error("Please select only one file");
    } else {
      if (selectedFile[0] && selectedFile[0].type === "application/pdf") {
        const reader = new FileReader();

        reader.onload = (e) => {
          setFile(selectedFile[0]);
          setFileDataURL(e.target.result); // Base64 for preview
          setFileName(selectedFile[0].name); // Set the file name
        };

        // Read the first file as a data URL
        reader.readAsDataURL(selectedFile[0]);
      } else {
        setError("Please select a valid PDF file.");
        toastr.error("Invalid file type. Please select a PDF.", "Error");
      }
    }
  };

  const validatePassword = (password) => {
    if (/\s/.test(password)) {
      return "Password cannot contain spaces.";
    }
    return null; // No error
  };

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      toastr.error("No file selected.", "Error");
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      toastr.error(passwordError);
      return;
    }

    const confirmPasswordError = validatePassword(confirmPassword);
    if (confirmPasswordError) {
      toastr.error(confirmPasswordError);
      return;
    }

    if (!password) {
      toastr.error("Please enter a password.");
      return;
    }
    if (!confirmPassword) {
      toastr.error("Please enter confirm password.");
      return;
    }

    if (password !== confirmPassword) {
      toastr.error("Confirm password not matched.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("password", password);

      const response = await axios.post(
        "https://conversion.surveypathshala.com/encrypt_pdf",
        formData, // Pass formData directly
        {
          headers: {
            "Content-Type": "multipart/form-data", // Set content type
          },
          responseType: "blob", // Expect a blob response
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      setDownloadUrl(url);

      toastr.success("PDF Protected Successfully", "Success");
    } catch (error) {
      if (error.response) {
        // Server responded with a status other than 2xx
        toastr.error(
          `Failed to Protect PDF: ${error.response.data.message}`,
          "Error"
        );
      } else if (error.request) {
        // No response was received
        toastr.error(
          "Network error. Please check your connection or try again later.",
          "Error"
        );
      } else {
        // Other errors
        toastr.error("Error: " + error.message, "Error");
      }
      setError("Failed to Protect PDF");
    } finally {
      setLoading(false);
    }
  };

  // Handle PDF preview
  const handlePreview = () => {
    if (downloadUrl) {
      setShowPreview(true);
    } else {
      toastr.error("No compressed PDF available for preview.", "Error");
    }
  };

  // When document loads successfully, set the number of pages
  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-center  w-full bg-[#EFEFEF] py-10 relative">
      <BreadCrumNavigation tool="Protect Pdf" top={2} route="/protect" />
      {!file ? (
        <div className="w-full py-10">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-4xl md:text-6xl font-bold text-[#3F3F3F]">
              Protect your PDF for free
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto mx-5 text-sm mt-5">
              Protect your PDFs for free, instantly with our PDF protection
              tool. Secure your files with a <br className="md:block hidden" />{" "}
              password and download your protected document immediately.
            </p>
          </div>
          {/* File selection via UploadFile component */}
          <UploadFile onFilesSelected={handleFileSelected} />
        </div>
      ) : (
        <div
          className={`w-full flex flex-col items-center  ${
            !showPreview ? "h-[600px]" : ""
          }`}
        >
          {downloadUrl && showPreview ? (
            <>
              <button
                onClick={() => setShowPreview(false)}
                className="my-5 bg-red-300 hover:bg-red-400 text-white font-semibold py-[.9rem] px-[3rem] rounded-full"
              >
                Close Preview
              </button>
              <div className=" h-[700px] overflow-y-scroll flex flex-col items-center mt-4">
                <Document
                  file={downloadUrl}
                  onLoadSuccess={onDocumentLoadSuccess}
                >
                  {/* Loop through all pages */}
                  {Array.from(new Array(numPages), (el, index) => (
                    <Page
                      key={`page_${index + 1}`}
                      pageNumber={index + 1}
                      width={700}
                    />
                  ))}
                </Document>
              </div>
            </>
          ) : downloadUrl ? (
            <>
              <p className="text-green-600 font-medium mb-6 mt-10">
                Congratulations! Your PDF has been protected.
              </p>
              <a
                href={downloadUrl}
                download="compressed.pdf"
                className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3 sm:px-[65px] px-16 rounded-full mt-4"
              >
                Download
              </a>
              <button
                onClick={handlePreview}
                className="bg-[#059C9C30] hover:bg-[#30aab1] border-2 border-[#117fae1e] text-white font-semibold py-3 px-[4.5rem] mt-5 rounded-full shadow-md transition duration-300"
              >
                Preview
              </button>
            </>
          ) : (
            <>
              {/* Show loader when compressing */}
              {loading ? (
                <Loader />
              ) : (
                <>
                  {/* Compress PDF button */}
                  <div className="flex flex-col md:flex-row items-center gap-3 mt-5">
                    <div className="p-2 border-2 border-[#44B7BC] rounded-full flex items-center w-full">
                      <input
                        type={passwordVisible ? "text" : "password"}
                        placeholder="Enter password..."
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="outline-none flex-grow bg-transparent"
                        minLength="6"
                        maxLength="16"
                      />
                      <FontAwesomeIcon
                        icon={passwordVisible ? faEyeSlash : faEye}
                        onClick={() => setPasswordVisible(!passwordVisible)}
                        className="cursor-pointer text-gray-500"
                        style={{ width: "20px", height: "20px" }}
                      />
                    </div>
                    <div className="p-2 border-2 border-[#44B7BC] rounded-full flex items-center w-full">
                      <input
                        type={confirmPasswordVisible ? "text" : "password"}
                        placeholder="Confirm password..."
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className=" outline-none rounded-full bg-transparent"
                        minLength="6"
                        maxLength="16"
                      />
                      <FontAwesomeIcon
                        icon={confirmPasswordVisible ? faEyeSlash : faEye}
                        onClick={() =>
                          setConfirmPasswordVisible(!confirmPasswordVisible)
                        }
                        className="cursor-pointer text-gray-500"
                        style={{ width: "20px", height: "20px" }}
                      />
                    </div>

                    <button
                      onClick={handleUpload}
                      className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3 px-16 rounded-full  cursor-pointer"
                    >
                      Protect
                    </button>
                  </div>

                  <div className="w-full flex flex-col items-center flex-wrap justify-center mt-7">
                    {fileDataURL && (
                      <Document
                        file={fileDataURL}
                        onLoadSuccess={onDocumentLoadSuccess}
                      >
                        <div
                          key={1}
                          className="m-2 p-4 border-2 border-white bg-white inline-block rounded"
                        >
                          <Page pageNumber={1} width={250} />
                        </div>
                      </Document>
                    )}
                    {/* Display selected file name */}
                    <p className="text-sm text-gray-700">{fileName}</p>
                  </div>

                  {/* Display error or loading states */}
                  {error && <p className="text-red-500">Error: {error}</p>}
                </>
              )}
            </>
          )}
        </div>
      )}
      {/* Render PDF preview if requested */}
    </div>
  );
};

export default ProtectPdf;
