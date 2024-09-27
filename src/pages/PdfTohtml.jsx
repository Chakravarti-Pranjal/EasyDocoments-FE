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

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function PdfToHtml() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [numPages, setNumPages] = useState(null);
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

  // Convert PDF to HTML
  const handleConvert = async () => {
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
        const loadingTask = pdfjs.getDocument(arrayBuffer);
        const pdf = await loadingTask.promise;

        let html = "";
        for (let i = 1; i <= pdf.numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageHtml = textContent.items.map((item) => item.str).join(" ");
          html += `<div class="page"><p>${pageHtml}</p></div>`;
        }

        // Pass the original PDF file along with the HTML content
        navigate("/htmldownload", {
          state: { htmlContent: html, fileName: file.name, pdfFile: file },
        });

        toastr.success("PDF converted to HTML successfully!", "Success");
      } catch (error) {
        setError("Failed to convert PDF to HTML.");
        toastr.error("Failed to convert PDF to HTML.", "Error");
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
                Convert PDF to HTML for free
              </h2>
              <p className="leading-8 mt-9 text-lg">
                Convert your PDF to an HTML format instantly.
              </p>
            </div>
            <ValidatedFileInput
              onFilesSelected={handleFileSelected}
              useIcon={false}
            />
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col items-center sm:mb-[150px] mb-[35px] mt-4">
          <button
            onClick={handleConvert}
            className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-2 sm:px-[65px] px-16 rounded-full mt-4"
          >
            Convert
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

export default PdfToHtml;
