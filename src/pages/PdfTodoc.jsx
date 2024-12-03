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
import { analytics, logEvent } from "../Firebase";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function PdfToDocs() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    logEvent(analytics, "pdf to doc.web", {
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

  const handleUpload = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }
    setLoading(true);
    setError(null);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("format", "word");

    try {
      const response = await axios.post(
        "https://conversion.surveypathshala.com/convert/",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          responseType: "blob",
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      setDownloadUrl(url);

      toastr.success("PDF converted to DOCX successfully!", "Success");

      // Ensure the state is set before navigating
      if (fileDataURL && url) {
        navigate("/success", {
          state: { file: fileDataURL, downloadUrl: url },
        });
      }
    } catch (error) {
      setError(error.message);
      toastr.error("Failed to convert PDF to DOCX.", "Error");
    } finally {
      setLoading(false);
    }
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
              <h2 className="text-[32px] md:text-5xl font-bold text-[#3F3F3F]">
                Convert Pdf to Doc's for free
              </h2>
              <p className=" mt-9 text-sm px">
                Add your free for free, on the fly with our PDF add doc's tool.
                Combine multiple PDFs <br className="hidden md:block" /> into
                one seamless document and download instantly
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
          <button
            onClick={handleUpload}
            className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-3  px-16 rounded-full mt-4"
          >
            Convert
          </button>
          <div className="w-full flex flex-wrap justify-center mb-4 mt-7  text-center">
            {fileDataURL && (
              <Document
                file={fileDataURL}
                onLoadSuccess={onDocumentLoadSuccess}
              >
                {Array.from(new Array(numPages), (el, index) => (
                  <div
                    key={`page_${index + 1}`}
                    className="m-2 p-4 border-2 border-white bg-white inline-block rounded-sm "
                  >
                    <Page pageNumber={index + 1} width={250} />
                  </div>
                ))}
              </Document>
            )}
          </div>

          {error && <p>Error: {error}</p>}
        </div>
      )}
    </div>
  );
}

export default PdfToDocs;
