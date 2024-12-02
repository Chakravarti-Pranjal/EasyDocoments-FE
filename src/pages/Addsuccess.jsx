import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { analytics, logEvent } from "../Firebase";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

function AddSuccess() {
  const location = useLocation();
  const { state } = location || {};
  const { file, downloadUrl } = state || {};

  const [showPreview, setShowPreview] = useState(false);
  const [numPages, setNumPages] = useState(null);

  // If no file or download URL is provided, display an error message
  if (!file || !downloadUrl) {
    return <p>Error: No file to preview or download!</p>;
  }

  useEffect(() => {
    logEvent(analytics, "AddBlankpage.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);
  // Function to handle downloading the PDF
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "modified_file.pdf"; // Custom filename for download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Toggle the preview display
  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  // Load success callback for the PDF document
  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };
  return (
    <div className="flex flex-col items-center w-full bg-[#EFEFEF] py-10 relative">
      <BreadCrumNavigation tool="AddPageNumber" top={2} />
      <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[450px]">
        {!showPreview && (
          <>
            <p className="text-green-600 font-medium mb-6">
              Your PDF has been add Page Number.
            </p>
            <button
              onClick={handleDownload}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3 px-8 rounded-full mt-4 shadow-md transition duration-300 relative left"
            >
              Download
            </button>
          </>
        )}

        <button
          onClick={togglePreview}
          className={`border-2 text-white font-semibold mt-5 rounded-full transition duration-300 ${
            showPreview
              ? "mt-5 mb-10 bg-red-300 hover:bg-red-400 text-white font-semibold px-12 py-3 rounded-full"
              : "bg-[#059C9C30] hover:bg-[#30aab1] border-[#117fae1e] px-10 py-3"
          }`}
        >
          {showPreview ? "Close" : "Preview"}
        </button>

        {showPreview && (
          <div className="flex flex-col items-center h-[700px] overflow-y-scroll">
            <Document file={downloadUrl} onLoadSuccess={onDocumentLoadSuccess}>
              {Array.from(new Array(numPages), (el, index) => (
                <Page
                  key={`page_${index + 1}`}
                  pageNumber={index + 1}
                  width={600} // Set the width for rendering the PDF
                />
              ))}
            </Document>
          </div>
        )}
      </div>
    </div>
  );
}

export default AddSuccess;
