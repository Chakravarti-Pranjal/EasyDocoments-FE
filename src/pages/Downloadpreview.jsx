import { useLocation } from "react-router-dom";
import { Document, Page } from "react-pdf";
import { useState, useEffect } from "react";
import { saveAs } from "file-saver";
// Ensure you install file-saver for downloading
import { analytics, logEvent } from "../Firebase";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

const DownloadPreview = () => {
  const location = useLocation();
  const { state } = location || {};
  const { file, downloadUrl, selectedImages, imagePositions, imageSize } =
    state || {};

  const [showPreview, setShowPreview] = useState(false);
  const [numPages, setNumPages] = useState(null);

  if (!file || !downloadUrl) {
    return <p>Error: No file preview or download available</p>;
  }

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "downloadprivew.web"); // Correct usage of logEvent
  }, []);

  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const handleDownloadClick = () => {
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "updated_pdf_with_resized_images.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getImageStyles = (pageIndex, imgIdx) => {
    const position = imagePositions[pageIndex]?.[imgIdx] || { x: 0, y: 0 };
    const size = imageSize || { width: 50, height: 50 };

    return {
      position: "absolute",
      left: position.x - 2,
      top: position.y - 1,
      width: `${size.width}px`,
      height: `${size.height}px`,
      zIndex: 10, // Ensure images are above the PDF content
    };
  };

  return (
    <div  className="flex flex-col items-center w-full bg-[#EFEFEF] py-10 pt-12 sm:pt-0 relative">
      <BreadCrumNavigation tool="Add Image" top={2} route="/add-image" />
      <div className="flex flex-col items-center justify-center text-center sm:mb-3 min-h-[450px]">
        {!showPreview && (
          <>
            <p className="text-green-600 font-medium mb-6 px-8 md:px-2">
              Congratulations! Your PDF with resized images has been processed.
            </p>
            <button
              onClick={handleDownloadClick}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3 px-8 rounded-full mt-4 shadow-md transition duration-300"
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
          {showPreview ? "Close Preview" : "Preview"}
        </button>

        {showPreview && (
          <div className="flex flex-col items-center h-[700px] overflow-y-scroll">
            <Document
              file={file}
              onLoadSuccess={onDocumentLoadSuccess}
              className="flex flex-col items-center"
            >
              {Array.from(new Array(numPages), (el, index) => (
                <div key={index} className="relative mb-4">
                  {/* Render the PDF page */}
                  <Page
                    pageNumber={index + 1}
                    width={475}
                    className="relative"
                  />

                  {/* Overlay the selected images for the current page */}
                  {selectedImages[index]?.map((image, imgIdx) => (
                    <img
                      key={image.key}
                      src={image.src}
                      alt={`Overlay image ${imgIdx}`}
                      style={getImageStyles(index, imgIdx)} // Position the image using the styles
                    />
                  ))}
                </div>
              ))}
            </Document>
          </div>
        )}
      </div>
    </div>
  );
};

export default DownloadPreview;
