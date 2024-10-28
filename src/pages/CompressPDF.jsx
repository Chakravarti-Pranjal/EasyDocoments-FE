import axios from "axios";
import React, { useEffect, useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import UploadFile from "../components/UploadFile";
import Loader from "../components/Loader";
import CustomSelect from "../components/Dropdown";
import { analytics, logEvent } from "../Firebase";

// Set up pdfjs worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;

const CompressPDF = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [fileName, setFileName] = useState(""); // State to store the file name
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [showPreview, setShowPreview] = useState(false); // State to control preview visibility
  const [numPages, setNumPages] = useState(null); // State to store number of pages

  window.scrollTo(0, 0);

  useEffect(() => {
    logEvent(analytics, "Compresspage.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  // Handle file selection and check file type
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

  // Handle PDF compression upload
  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      toastr.error("No file selected.", "Error");
      return;
    }

    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("file", file);

    try {
      // Upload file for compression
      const response = await axios.post(
        "https://api.easydocoments.com/v1/compress/pdf",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
            "api-key":
              "V9dlnpPotY4NzJWB9cwhdLeAba1Zc4UyFlmwq9df2PrH0KquXBu9e7hJuAa5jxPR",
          },
        }
      );

      const pdfUrl = `https://easydocoments.com${response.data.data.pdfUrl}`;
      console.log(pdfUrl);

      const pdfResponse = await axios.get(pdfUrl, { responseType: "blob" });
      console.log(pdfResponse);

      const downloadUrl = window.URL.createObjectURL(pdfResponse.data);

      setDownloadUrl(downloadUrl);
      toastr.success("PDF compressed successfully!", "Success");
    } catch (error) {
      setError("Failed to compress the PDF.");
      toastr.error("Error compressing the PDF. Please try again.", "Error");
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
    <div className="flex flex-col items-center justify-center w-full bg-[#EFEFEF] py-10">
      {!file ? (
        <div className="w-full py-10">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-5xl font-bold text-[#3F3F3F]">
              Compress your PDF for free
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto mt-5 text-sm  mx-5">
              Compress your PDFs for free, instantly with our PDF compression
              tool. Reduce file size
              <br className="md:block hidden" /> without losing quality and
              download your optimized document immediately.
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
              <div className=" h-[700px] overflow-y-scroll flex flex-col items-center mt-2.5">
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
                Congratulations! Your PDF has been compressed.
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
                  <div className="flex gap-4">
                    <CustomSelect />
                    <button
                      onClick={handleUpload}
                      className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3 px-16 rounded-full mt-5 mb-2 cursor-pointer"
                    >
                      Compress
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

export default CompressPDF;
