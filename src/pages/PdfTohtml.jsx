import React, { useEffect, useState } from "react";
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

function PdfToHtml() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    logEvent(analytics, "pdfTohtmlpage.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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

  const handleConvert = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError(null);

    if (file.type === "application/pdf") {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;

        let html = "";

        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);

          // Extract text content
          const textContent = await page.getTextContent();
          const textItems = textContent.items.map((item) => item.str).join(" ");
          html += `<div class="page"><p>${textItems}</p></div>`;

          // Extract images from the page
          const images = await extractImagesFromPage(page);
          images.forEach((imgDataUrl, idx) => {
            html += `<div class="page"><img src="${imgDataUrl}" alt="Image ${pageNum}-${idx}" /></div>`;
          });
        }

        navigate("/htmldownload", {
          state: { htmlContent: html, fileName: file.name, pdfFile: file },
        });

        toastr.success("PDF converted to HTML successfully!", "Success");
      } catch (err) {
        console.error(err);
        setError("Failed to convert PDF to HTML.");
        toastr.error("Failed to convert PDF to HTML.", "Error");
      } finally {
        setLoading(false);
      }
    } else if (file.type.startsWith("image/")) {
      try {
        const htmlContent = `<div class="page"><img src="${fileDataURL}" alt="Image PDF" /></div>`;

        navigate("/htmldownload", {
          state: { htmlContent, fileName: file.name, pdfFile: file },
        });

        toastr.success("Image converted to HTML successfully!", "Success");
      } catch (err) {
        console.error(err);
        setError("Failed to convert image to HTML.");
        toastr.error("Failed to convert image to HTML.", "Error");
      } finally {
        setLoading(false);
      }
    } else {
      setError("Unsupported file type. Please upload a PDF or an image.");
      setLoading(false);
    }
  };

  // Helper function to extract images from a page
  const extractImagesFromPage = async (page) => {
    const operatorList = await page.getOperatorList();
    const images = [];

    for (let i = 0; i < operatorList.fnArray.length; i++) {
      if (operatorList.fnArray[i] === pdfjs.OPS.paintImageXObject) {
        const imgIndex = operatorList.argsArray[i][0]; // Get image index
        const img = await page.objs.get(imgIndex); // Get the image object

        // Check if the image is valid
        if (img && img.data) {
          const canvas = document.createElement("canvas");
          canvas.width = img.width; // Set canvas width
          canvas.height = img.height; // Set canvas height
          const ctx = canvas.getContext("2d");

          const imageData = new ImageData(
            new Uint8ClampedArray(img.data),
            img.width,
            img.height
          );
          ctx.putImageData(imageData, 0, 0);
          images.push(canvas.toDataURL("image/png"));
        }
      }
    }
    return images;
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  // <div className="fixed inset-0 flex items-center justify-center bg-[#F5F5F5] bg-opacity-75 z-50 ">
  //   <Loader />
  // </div>;
  return (
    <div className="flex flex-col items-center justify-center bg-[#F5F5F5] relative min-h-screen">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#F5F5F5] bg-opacity-75 z-50">
          <Loader />
        </div>
      )}

      {!file ? (
        <div className="w-full py-10">
          <div className="w-full py-10">
            <div className="mx-auto text-center mb-10">
              <h2 className="text-5xl font-bold text-[#3F3F3F]">
                Convert PDF to HTML for free
              </h2>
              <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mt-5 mx-5">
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
                onLoadError={(err) => {
                  console.error(err);
                  setError("Failed to load PDF.");
                  toastr.error("Failed to load PDF.", "Error");
                }}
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
