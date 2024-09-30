import axios from "axios";
import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import ValidatedFileInput from "./ValidateFileInput";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib"; // Added StandardFonts import

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function Addpagenumber() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [location, setLocation] = useState("bottom-right"); // New state for dropdown
  const navigate = useNavigate();

  // Handle file selection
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

  // Function to calculate x and y based on the location selection
  const getPageNumberCoordinates = (page, width, height) => {
    let x = 0;
    let y = 0;
    switch (location) {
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

  // Add page numbers to PDF and prepare for download
  const addPageNumbersAndDownload = async () => {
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

        // Add page numbers
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica); // Ensure font is embedded correctly
        const fontSize = 12;

        for (let i = 0; i < totalPages; i++) {
          const page = pdfDoc.getPage(i);
          const { width, height } = page.getSize();
          const { x, y } = getPageNumberCoordinates(page, width, height); // Get coordinates based on location

          page.drawText(`Page ${i + 1} of ${totalPages}`, {
            x: x,
            y: y,
            size: fontSize,
            font: font,
            color: rgb(0, 0, 0),
          });
        }

        // Serialize the PDFDocument to bytes (a Uint8Array)
        const pdfBytes = await pdfDoc.save();

        // Create a Blob and download the PDF
        const blob = new Blob([pdfBytes], { type: "application/pdf" });
        const link = document.createElement("a");
        link.href = URL.createObjectURL(blob);
        link.download = `Modified_${file.name}`;
        link.click();

        toastr.success("PDF downloaded successfully!", "Success");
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
    <div className="flex flex-col items-center justify-center bg-[#F5F5F5] relative min-h-screen">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
          <Loader />
        </div>
      )}

      {!file ? (
        <div className="w-full  py-10">
          <div className="w-full py-10">
            <div className="mx-auto text-center mb-10">
              <h2 className="text-5xl font-bold text-[#3F3F3F]">
                Preview and Download PDF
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
        </div>
      ) : (
        <div className="w-full flex flex-col items-center sm:mb-[150px] mb-[35px] mt-4">
          {/* Dropdown to select page number location */}
          <div className="relative right-60 top-[41px]  rounded-full ml-24">
            <label htmlFor="location" className=" "></label>
            <select
              id="location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="text-[#8E98A8] items-center  font-semibold py-[0.75rem] px-3 rounded-full  cursor-pointer border border-gray-300 text-sm"
            >
              <option value="top-left">Top-Left</option>
              <option value="top-right">Top-Right</option>
              <option value="bottom-left">Bottom-Left</option>
              <option value="bottom-right">Bottom-Right</option>
            </select>
          </div>

          <button
            onClick={addPageNumbersAndDownload}
            className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-2 sm:px-[65px] px-16 rounded-full "
          >
            Apply
          </button>
          <div className="w-full flex flex-wrap justify-center mb-4 mt-7">
            {fileDataURL && (
              <Document
                file={fileDataURL}
                onLoadSuccess={onDocumentLoadSuccess}
              >
                {Array.from(new Array(numPages), (el, index) => (
                  <div
                    key={`page_${index + 1}`}
                    className="m-2 p-4 border-2 border-white bg-white inline-block rounded-3xl"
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
