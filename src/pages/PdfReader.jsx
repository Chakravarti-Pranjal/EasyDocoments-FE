import React, { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { analytics, logEvent } from "../Firebase";
import UploadFile from "../components/UploadFile";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

// Set up pdfjs worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;

const PdfReader = () => {
  window.scrollTo({ top: 0, behavior: "auto" });
  const [selectedFile, setSelectedFile] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    logEvent(analytics, "pdf_reading");
  }, []);

  const onFileSelected = (files) => {
    const file = files[0];
    if (file) {
      setSelectedFile(file);
      setPdfUrl(URL.createObjectURL(file)); // Automatically set PDF URL for preview
    } else {
      toastr.error("Please select a valid PDF file.", "Error");
    }
  };

  const closePreview = () => {
    setSelectedFile(null);
    setPdfUrl(null);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setLoading(false);
  };

  return (
    <div className="flex flex-col items-center w-full bg-[#EFEFEF] pt-10 md:py-10 relative">
      <BreadCrumNavigation tool="Read Pdf" top={2} route="/read" />
      {!selectedFile ? (
        <div className="w-full py-10">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3F3F3F]">
              Read your PDF for free
            </h2>
            <p className="md:leading-8 md:mt-9 mt-5 md:mx-0 mx-5 md:text-lg text-[12px]">
              Read PDFs with ease, using our PDF reading tool. Open, view, and
              navigate <br className="md:block hidden" /> through your PDFs
              instantly with our user-friendly interface.
            </p>
          </div>

          <UploadFile onFilesSelected={onFileSelected} useIcon={false} />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[450px] pt-10">
          <button
            onClick={closePreview}
            className="bg-red-300 hover:bg-red-400 text-white font-semibold py-2 px-[3.2rem] mb-2 rounded-full"
          >
            Close
          </button>

          <div className="w-full h-[700px] overflow-y-scroll flex flex-col items-center mt-4">
            <Document
              file={pdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadStart={() => setLoading(true)}
            >
              {Array.from(new Array(numPages), (el, index) => (
                <Page
                  key={`page_${index + 1}`}
                  pageNumber={index + 1}
                  className="mb-4"
                  renderMode="canvas"
                  width={
                    document.body.clientWidth > 768
                      ? 600
                      : document.body.clientWidth - 40
                  }
                />
              ))}
            </Document>
          </div>
        </div>
      )}
    </div>
  );
};

export default PdfReader;
