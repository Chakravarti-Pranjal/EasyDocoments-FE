import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Document, Page } from "react-pdf";
import { saveAs } from "file-saver";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { analytics, logEvent } from "../Firebase";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

function Removedownlad() {
  const location = useLocation();
  const { state } = location || {};
  const { pdfBytes } = state || {}; // Updated: pdfBytes passed from RemovePage component

  const [showPreview, setShowPreview] = useState(false);
  const [numPages, setNumPages] = useState(null); // State to store the number of pages
  const [pdfFile, setPdfFile] = useState(null); // State to store PDF blob for preview

  // Create a Blob from the pdfBytes for previewing
  useEffect(() => {
    if (pdfBytes) {
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      setPdfFile(URL.createObjectURL(blob));
    }
  }, [pdfBytes]);

  useEffect(() => {
    logEvent(analytics, "Removedownloadpage.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  if (!pdfBytes) {
    return <p>Error: No PDF data available for preview or download!</p>;
  }

  // Handle PDF download
  const handleDownload = () => {
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    saveAs(blob, "modified_file.pdf"); // You can customize the filename
  };

  // Toggle PDF preview visibility
  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  // Function called when the PDF is successfully loaded to set the number of pages
  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-center w-full bg-[#EFEFEF] relative ">
      <BreadCrumNavigation tool="Remove Page" top={2} />
      <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[500px] pt-10">
        {!showPreview && (
          <>
            <p className="text-green-600 font-medium mb-6">
              Pages have been successfully removed from your PDF.
            </p>

            <button
              onClick={handleDownload}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold rounded-full mt-4 px-7 py-3"
            >
              Download
            </button>
          </>
        )}

        <div className="flex flex-col items-center">
          <button
            onClick={togglePreview}
            className={`border-2 text-white font-semibold mt-5 rounded-full transition duration-300 px-7 py-2 ${
              showPreview
                ? "mt-5 mb-10 bg-red-300 hover:bg-red-400 text-white font-semibold px-8 py-3 rounded-full"
                : "bg-[#059C9C30] hover:bg-[#30aab1] px-8 border-[#117fae1e]"
            }`}
          >
            {showPreview ? "Close Preview" : "Preview"}
          </button>
          {showPreview && pdfFile && (
            <div className="flex flex-col items-center mb-5 w-full gap-3 h-[700px] overflow-y-scroll">
              <Document
                file={pdfFile} // Use the blob URL for the Document component
                onLoadSuccess={onDocumentLoadSuccess}
              >
                {/* Loop through all pages and render them */}
                {Array.from(new Array(numPages), (el, index) => (
                  <Page
                    key={`page_${index + 1}`}
                    pageNumber={index + 1}
                    width={600}
                  />
                ))}
              </Document>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Removedownlad;
