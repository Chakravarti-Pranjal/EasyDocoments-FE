import React, { useEffect, useState } from "react";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import UploadFilehtml from "../pages/UploadFilehtml";
import Loader from "../components/Loader";
import { analytics, logEvent } from "../Firebase";
import html2pdf from "html2pdf.js";

function Htmltopdf() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [htmlContent, setHtmlContent] = useState(null);
  const [showPreview, setShowPreview] = useState(false); // State to handle preview

  useEffect(() => {
    logEvent(analytics, "pdfTohtmlpage.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleFileSelected = (htmlText) => {
    if (htmlText) {
      setHtmlContent(htmlText);
      toastr.success("your file converted sucessfully"); // Set the raw HTML content directly
    }
  };

  const convertToPdf = () => {
    const element = document.createElement("div");

    // Insert the HTML content into a temporary div and apply styles similar to your image preview
    element.innerHTML = `<div class="mx-2 bg-white border w-auto shadow-md rounded-lg p-4">${htmlContent}</div>`;

    const opt = {
      margin: 1,
      filename: "converted.pdf",
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    };

    setLoading(true); // Show loader while converting
    html2pdf()
      .from(element)
      .set(opt)
      .save()
      .then(() => {
        setLoading(false); // Hide loader after conversion
        toastr.success("PDF successfully download.");
      })
      .catch((err) => {
        setLoading(false);
        setError("Error generating PDF");
        toastr.error("Failed to generate PDF");
      });
  };

  const togglePreview = () => {
    setShowPreview(!showPreview); // Toggle between preview and close preview
  };

  // Function to split content into pages
  const splitContentIntoPages = (content) => {
    const pageHeight = 11 * 96; // 11 inches converted to pixels (assuming 96 dpi)
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = content;
    const pages = [];
    let currentPageContent = "";
    let currentHeight = 0;

    Array.from(tempDiv.children).forEach((child) => {
      const childHeight = child.offsetHeight; // Get height of the current child
      if (currentHeight + childHeight > pageHeight) {
        // Start a new page if the current page is full
        pages.push(currentPageContent);
        currentPageContent = ""; // Reset current page content
        currentHeight = 0; // Reset current height
      }
      currentPageContent += child.outerHTML; // Add child to current page content
      currentHeight += childHeight; // Update current height
    });

    if (currentPageContent) {
      pages.push(currentPageContent); // Push the last page if not empty
    }

    return pages;
  };

  return (
    <div className="flex flex-col items-center justify-center bg-[#EFEFEF] relative py-10">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-opacity-75 z-50 ">
          <Loader />
        </div>
      )}

      {!htmlContent ? (
        <div className="w-full py-10 ">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-[42px] md:text-5xl font-bold text-[#3F3F3F]">
              Convert HTML to PDF for free
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mt-5 mx-5">
              Upload your HTML file to convert it to a PDF format instantly.
            </p>
          </div>
          <UploadFilehtml onFilesSelected={handleFileSelected} />
        </div>
      ) : (
        <div className="w-full flex flex-col items-center sm:mb-[150px] mb-[35px] mt-4 min-h-[300px]">
          <div className="w-full flex justify-center mt-7 mb-4">
            {/* Toggle between "Preview" and "Close Preview" buttons */}
            <button
              onClick={togglePreview}
              className={`border-2 text-white font-semibold  rounded-full transition duration-300 px-7 py-2 ${
                showPreview
                  ? "mt-5 mb-10 bg-red-300 hover:bg-red-400 text-white font-semibold px-8 py-3 rounded-full"
                  : "bg-[#059C9C30] hover:bg-[#30aab1] px-8 border-[#117fae1e]"
              }`}
            >
              {showPreview ? "Closed" : "Preview"}
            </button>
          </div>

          {showPreview && (
            <div className="w-full flex justify-center mb-4 mt-4">
              {/* Preview container simulating multiple pages */}
              <div className="w-[8.5in] flex flex-col items-center">
                {/* Render each page separately */}
                {splitContentIntoPages(htmlContent).map(
                  (pageContent, index) => (
                    <div
                      key={index}
                      className="w-[8.5in] h-[11in] border shadow-lg bg-white p-4 mb-4 overflow-auto page"
                      dangerouslySetInnerHTML={{ __html: pageContent }}
                    />
                  )
                )}
              </div>
            </div>
          )}

          {/* Convert to PDF button */}
          <div className="w-full flex justify-center mt-4">
            <button
              onClick={convertToPdf}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3 px-8 rounded-full shadow-md transition duration-300"
            >
              Download
            </button>
          </div>

          {error && <p className="text-red-500 mt-4">Error: {error}</p>}
        </div>
      )}
    </div>
  );
}
export default Htmltopdf;
