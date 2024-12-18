import { useLocation } from "react-router-dom";
import BreadCrumNavigation from "../../components/BreadCrumNavigation";
import { Document, Page } from "react-pdf";
import { useState } from "react";

const DownloadForm = () => {
  const [showPreview, setShowPreview] = useState(false);
  const [numPages, setNumPages] = useState(null);

  const location = useLocation(); // Get the state passed during navigation
  const modifiedPdf = location.state?.modifiedPdf;

  const handleDownload = () => {
    if (modifiedPdf) {
      const link = document.createElement("a");
      link.href = modifiedPdf;
      link.download = "modified_form.pdf";
      link.click();
    }
  };

  const handlePreview = () => {
    if (modifiedPdf) {
      setShowPreview(true); // Enable preview mode
    } else {
      toastr.error("No merged PDF available for preview.", "Error");
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className=" relative min-h-[600px] py-10 bg-[#efefef] flex flex-col items-center">
      <BreadCrumNavigation tool="Fill-&-Sign" top="2" route="/Fill-&-Sign" />

      {showPreview ? (
        <>
          <button
            onClick={() => setShowPreview(false)}
            className=" bg-red-300 hover:bg-red-400 text-white font-semibold py-[0.8rem] px-[3.2rem] my-5 rounded-full"
          >
            Close
          </button>

          <div className=" mb-5 h-[700px] overflow-y-scroll flex flex-col items-center mt-4">
            {/* PDF Preview Section: Render all pages of the merged PDF */}
            <Document
              file={modifiedPdf}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadStart={() => setLoading(true)} // Show loader when starting to load
            >
              {Array.from(new Array(numPages), (el, index) => (
                <Page
                  key={`page_${index + 1}`}
                  pageNumber={index + 1}
                  className="mb-4"
                  renderMode="canvas"
                  width={
                    document.body.clientWidth > 768
                      ? 768
                      : document.body.clientWidth - 40
                  }
                />
              ))}
            </Document>
          </div>
        </>
      ) : (
        <div className="flex flex-col items-center justify-center text-center pt-10">
          <p className="text-green-600 font-medium mb-6">
            Congratulations! Your document is ready.
          </p>
          <button
            className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-16 rounded-full mt-4 shadow-md transition duration-300"
            onClick={handleDownload}
          >
            Download
          </button>
          <button
            className="bg-[#059C9C30] hover:bg-[#30aab1] border-2 border-[#117fae1e] text-white font-semibold py-4 px-[4.5rem] mt-5 rounded-full shadow-md transition duration-300"
            onClick={handlePreview}
          >
            Preview
          </button>
        </div>
      )}
    </div>
  );
};

export default DownloadForm;
