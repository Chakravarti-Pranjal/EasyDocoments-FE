import axios from "axios";
import React, { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import ValidatedFileInput from "./ValidateFileInput";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { analytics, logEvent } from "../Firebase"; // Added StandardFonts import
import BreadCrumNavigation from "../components/BreadCrumNavigation";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function Addpagenumber() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [location, setLocation] = useState("bottom-right");
  const [pageNumberFormat, setPageNumberFormat] = useState("page-of-total"); // Added page number format state
  const navigate = useNavigate();

  useEffect(() => {
    logEvent(analytics, "AddpageNumber.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  const handleFileSelected = (selectedFile) => {
    if (selectedFile) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFile(selectedFile);
        setFileDataURL(e.target.result);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  const getPageNumberCoordinates = (page, width, height) => {
    let x = 0;
    let y = 0;
    switch (location) {
      case "center":
        x = width / 2 - 20;
        y = 30;
        break;
      case "top-left":
        x = 20;
        y = height - 30;
        break;
      case "top-right":
        x = width - 80;
        y = height - 30;
        break;
      case "bottom-left":
        x = 20;
        y = 30;
        break;
      case "bottom-right":

      default:
        x = width - 80;
        y = 30;
        break;
    }
    return { x, y };
  };

  const addPageNumbersAndNavigate = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError(null);

    const fileReader = new FileReader();

    fileReader.onload = async (e) => {
      const arrayBuffer = e.target.result;

      try {
        const pdfDoc = await PDFDocument.load(arrayBuffer);
        const totalPages = pdfDoc.getPageCount();

        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        const fontSize = 12;

        for (let i = 0; i < totalPages; i++) {
          const page = pdfDoc.getPage(i);
          const { width, height } = page.getSize();
          const { x, y } = getPageNumberCoordinates(page, width, height);

          // Determine the page numbering format
          const pageNumberText =
            pageNumberFormat === "page-of-total"
              ? `Page ${i + 1} of ${totalPages}`
              : `${i + 1}`; // Simple page number

          // Add the page number text to the page
          page.drawText(pageNumberText, {
            x,
            y,
            size: fontSize,
            font,
            color: rgb(0, 0, 0),
          });
        }

        const pdfBytes = await pdfDoc.save();
        const blob = new Blob([pdfBytes], { type: "application/pdf" });
        const downloadUrl = URL.createObjectURL(blob);

        toastr.success("PDF modified successfully!", "Success");

        // Navigate to the download page and pass the file and download URL as state
        navigate("/add-download", {
          state: { file: fileDataURL, downloadUrl },
        });
      } catch (error) {
        setError("Failed to modify and download PDF.");
        toastr.error("Failed to modify and download PDF.", "Error");
      } finally {
        setLoading(false);
      }
    };

    fileReader.readAsArrayBuffer(file);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-center  bg-[#F5F5F5] py-10 relative  md:pt-0">
      <BreadCrumNavigation tool="AddPageNumber" top={2} route="/add" />
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <Loader />
        </div>
      )}

      {!file ? (
        <div className="w-full py-10">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-[38px] md:text-6xl font-bold text-[#3F3F3F]">
              Add Page Number in your pdf
            </h2>
            <p className="leading-8 mt-9 text-lg">
              Preview your PDF and add page numbers for download.
            </p>
          </div>
          <ValidatedFileInput
            onFilesSelected={handleFileSelected}
            onClick={window.scrollTo(0, 0)}
            useIcon={false}
          />
        </div>
      ) : (
        <div className="w-full flex flex-col items-center mt-4">
          <div className="flex flex-wrap gap-4 tex-center items-center justify-center mt-12">
            <div className=" rounded-full ">
              <label htmlFor="location">Position:</label>
              <select
                id="location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="text-[#8E98A8] items-center font-semibold py-[0.75rem] px-3 rounded-full cursor-pointer border border-gray-300 text-sm outline-none"
              >
                <option value="top-left">Top-Left</option>
                <option value="top-right">Top-Right</option>
                <option value="bottom-left">Bottom-Left</option>
                <option value="bottom-right">Bottom-Right</option>
                <option value="center">Center</option>
              </select>
            </div>

            <div className="rounded-full ">
              <label htmlFor="pageNumberFormat">Format:</label>
              <select
                id="pageNumberFormat"
                value={pageNumberFormat}
                onChange={(e) => setPageNumberFormat(e.target.value)}
                className="text-[#8E98A8] items-center font-semibold py-3 px-3 rounded-full cursor-pointer border border-gray-300 text-sm outline-none"
              >
                <option value="page-of-total">Page X of N</option>
                <option value="simple-number">p(n)</option>
              </select>
            </div>

            <button
              onClick={addPageNumbersAndNavigate}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold px-10 rounded-full py-2"
            >
              Apply
            </button>
          </div>

          <div className="w-full flex flex-wrap justify-center text-center mb-4 mt-7">
            {fileDataURL && (
              <Document
                file={fileDataURL}
                onLoadSuccess={onDocumentLoadSuccess}
              >
                {Array.from(new Array(numPages), (el, index) => (
                  <div
                    key={`page_${index + 1}`}
                    className="m-2 p-4 border-2 border-white bg-white inline-block rounded-lg"
                  >
                    <Page pageNumber={index + 1} width={250} />
                  </div>
                ))}
              </Document>
            )}
          </div>

          {error && <p className="text-red-500">Error: {error}</p>}
        </div>
      )}
    </div>
  );
}

export default Addpagenumber;
