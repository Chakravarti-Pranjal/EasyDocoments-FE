import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { analytics, logEvent } from "../Firebase";

function DownloadPage() {
  const location = useLocation();

  useEffect(() => {
    logEvent(analytics, "previewhtmlpage.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  const { htmlContent, fileName, pdfFile } = location.state || {
    htmlContent: null,
    fileName: null,
    pdfFile: null,
  };
  const [showPreview, setShowPreview] = useState(false);
  const [numPages, setNumPages] = useState(null);

  const handleDownload = () => {
    if (htmlContent) {
      const blob = new Blob([htmlContent], { type: "text/html" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = fileName.replace(".pdf", ".html");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-center w-full bg-[#EFEFEF] py-10">
      <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[450px]">
        {!showPreview && (
          <>
            <p className="text-green-600 font-medium mb-6">
              Congratulations! Your PDF with Html has been processed.
            </p>

            <button
              onClick={handleDownload}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold rounded-full mt-4 px-7 py-3"
            >
              Download
            </button>
          </>
        )}
        <button
          onClick={togglePreview}
          className={`border-2 text-white font-semibold mt-5 rounded-full transition duration-300 px-7 py-2 ${
            showPreview
              ? "mt-5 mb-10 bg-red-300 hover:bg-red-400 text-white font-semibold px-7 py-3 rounded-full"
              : "bg-[#059C9C30] hover:bg-[#30aab1] border-[#117fae1e]"
          }`}
        >
          {showPreview ? "Close" : "Preview"}
        </button>

        {/* Preview Section */}
        <div className="flex flex-col items-center   ">
          {showPreview && (
            <div className="flex flex-col items-center lg:w-[50vw] w-full mx-10  bg-white md:mx-auto h-[700px]  overflow-y-scroll p-5">
              {/* Render HTML content if available */}
              {htmlContent ? (
                <div
                  className="html-preview p-4"
                  dangerouslySetInnerHTML={{ __html: htmlContent }}
                />
              ) : (
                pdfFile && (
                  <Document
                    file={pdfFile}
                    onLoadSuccess={onDocumentLoadSuccess}
                  >
                    {Array.from(new Array(numPages), (el, index) => (
                      <Page
                        key={`page_${index + 1}`}
                        pageNumber={index + 1}
                        width={600}
                      />
                    ))}
                  </Document>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default DownloadPage;
