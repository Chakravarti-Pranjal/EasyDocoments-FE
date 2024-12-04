import React, { useState, useEffect } from "react";
import { PDFDocument } from "pdf-lib";
import { useNavigate } from "react-router-dom";
import { pdfjs, Document, Page } from "react-pdf";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import ValidatedFileInput from "./ValidateFileInput";
import { analytics, logEvent } from "../Firebase";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

toastr.options = {
  closeButton: true,
  progressBar: true,
  timeOut: "3000",
  extendedTimeOut: "1000",
  preventDuplicates: true,
  newestOnTop: true,
};

const RemovePage = () => {
  const [pdfDoc, setPdfDoc] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [checkedPages, setCheckedPages] = useState(new Set());
  const [errorMessage, setErrorMessage] = useState("");
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pdfDoc]);

  useEffect(() => {
    logEvent(analytics, "Remove page.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  useEffect(() => {
    const loadPdf = async () => {
      if (file) {
        try {
          const fileBytes = await file.arrayBuffer();
          const doc = await PDFDocument.load(fileBytes);
          setPdfDoc(doc);
          setErrorMessage("");
          setCheckedPages(new Set());
        } catch (error) {
          console.error("Error loading PDF:", error);
          toastr.error("Failed to load PDF. Please try another file.", "Error");
        }
      }
    };

    loadPdf();
  }, [file]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    if (numPages === 1) {
      toastr.error("PDF must contain more than 1 page.");
      setFile(null);
      setFileDataURL(null);
    }
    setCheckedPages(new Set());
  };

  const handleCheckboxChange = (pageNumber) => {
    const updatedCheckedPages = new Set(checkedPages);
    if (updatedCheckedPages.has(pageNumber)) {
      updatedCheckedPages.delete(pageNumber);
    } else {
      updatedCheckedPages.add(pageNumber);
    }
    setCheckedPages(updatedCheckedPages);

    if (updatedCheckedPages.size === 0) {
      setErrorMessage("Please select at least one page to remove.");
    } else if (updatedCheckedPages.size === numPages) {
      setErrorMessage("Cannot remove all pages.");
    } else {
      setErrorMessage("");
    }
  };

  const handleRemovePages = async () => {
    if (!pdfDoc || checkedPages.size === 0) {
      setErrorMessage("Please select at least one page to remove.");
      return;
    }

    if (checkedPages.size === numPages) {
      setErrorMessage("Cannot remove all pages.");
      return;
    }

    try {
      const newPdfDoc = await PDFDocument.create();
      const pages = pdfDoc.getPages();

      for (let i = 0; i < numPages; i++) {
        if (!checkedPages.has(i)) {
          const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [i]);
          newPdfDoc.addPage(copiedPage);
        }
      }

      const newPdfBytes = await newPdfDoc.save();
      navigate("/Removedownload", { state: { pdfBytes: newPdfBytes } }); // Redirect to download page with PDF data

      toastr.success("Pages removed successfully!", "Success");
    } catch (error) {
      console.error("Error removing pages:", error);
      toastr.error("Failed to remove pages. Please try again.", "Error");
    }
  };

  const handleFileSelected = (selectedFile) => {
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onload = (e) => {
        setFileDataURL(e.target.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  return (
    <div className="flex flex-col items-center  bg-[#F5F5F5] relative py-10">
      <BreadCrumNavigation tool="Remove Page" top={2} route="remove" />
      {!file ? (
        <div className="w-full py-10">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3F3F3F]">
              Select a PDF to Remove Pages
            </h2>
            <p className="leading-8 mt-4 text-lg">
              Upload your PDF file to start removing unwanted pages.
            </p>
          </div>
          <ValidatedFileInput
            onFilesSelected={handleFileSelected}
            useIcon={false}
          />
        </div>
      ) : (
        <div className="w-full flex flex-col items-center sm:mb-[150px] mb-[35px] mt-4">
          <button
            onClick={handleRemovePages}
            className={`bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3  px-16 rounded-full mt-4 ${
              !pdfDoc || checkedPages.size === 0 || errorMessage !== ""
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
            disabled={!pdfDoc || checkedPages.size === 0 || errorMessage !== ""}
          >
            Remove Pages
          </button>

          <div className="h-5">
            {errorMessage && (
              <p className="text-red-600  h-5">{errorMessage}</p>
            )}
          </div>

          <div className="w-full flex flex-wrap justify-center mb-4 mt-7">
            <Document
              file={fileDataURL}
              onLoadSuccess={onDocumentLoadSuccess}
              className="text-center"
            >
              <div className="flex flex-wrap justify-center">
                {Array.from(new Array(numPages), (el, index) => (
                  <label
                    key={`page_${index + 1}`}
                    className="rounded-xl bg-white border-2 border-gray-300 p-2 inline-block justify-center items-center shadow relative m-2 cursor-pointer"
                    style={{ width: "200px", height: "300px", margin: "10px" }}
                  >
                    <div className="flex flex-col items-center">
                      <input
                        type="checkbox"
                        onChange={() => handleCheckboxChange(index)}
                        className="mb-2 absolute top-2 right-2 z-10"
                      />
                      <Page pageNumber={index + 1} width={180} />
                    </div>
                  </label>
                ))}
              </div>
            </Document>
          </div>
        </div>
      )}
    </div>
  );
};

export default RemovePage;
