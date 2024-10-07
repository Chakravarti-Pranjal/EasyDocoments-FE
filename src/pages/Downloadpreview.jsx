import { useLocation } from "react-router-dom";
import { Document, Page } from "react-pdf";
import { useState } from "react";

const DownloadPreview = () => {
  const location = useLocation();
  const { state } = location || {};
  const { file, downloadUrl, selectedImages, imagePositions } = state || {}; // Destructure imagePositions

  const [showPreview, setShowPreview] = useState(false);
  const [numPages, setNumPages] = useState(null);

  if (!file || !downloadUrl) {
    return <p>Error: No file preview or download available</p>;
  }

  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  const handleDownloadClick = () => {
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "updated_pdf.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center w-full bg-[#EFEFEF] py-10">
      <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[450px]">
        {/* Conditionally render the message and download button when preview is closed */}
        {!showPreview && (
          <>
            <p className="text-green-600 font-medium mb-6">
              Congratulations! Your PDF with images has been processed.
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
                  <Page pageNumber={index + 1} />
                  {/* Render selected images for each page */}
                  {selectedImages &&
                    selectedImages[index] &&
                    selectedImages[index].map((image, imgIdx) => (
                      <img
                        key={imgIdx}
                        src={image.src}
                        alt={`Selected Image ${imgIdx + 1} on Page ${
                          index + 1
                        }`}
                        className="absolute" // Adjust styles as needed
                        style={{
                          left: `${imagePositions[index][imgIdx].x}px`, // Use positions for x
                          top: `${imagePositions[index][imgIdx].y}px`, // Use positions for y
                          width: "50px", // Adjust width and height as needed
                          height: "50px",
                        }}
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
