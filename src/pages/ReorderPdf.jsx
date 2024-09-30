import React, { useState, useEffect } from "react";
import UploadFile from "../components/UploadFile";
import toastr from "toastr";
import { PDFDocument } from "pdf-lib";
import { Document, Page } from "react-pdf";
import DraggablePage from "../components/Draggble";

const ReorderPdf = () => {
  window.scrollTo({ top: 0, behavior: "auto" });

  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [numPages, setNumPages] = useState(0);
  const [pages, setPages] = useState([]);
  const [originalPages, setOriginalPages] = useState([]);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [showPreview, setShowPreview] = useState(false);

  // Handle file selection
  const handleFileSelected = async (selectedFile) => {
    if (selectedFile.length > 1) {
      toastr.warning("You can only select one PDF file.");
      return;
    }

    const newFile = selectedFile[0];
    const reader = new FileReader();

    // Reading the file as Data URL
    reader.onload = (e) => {
      setFile([{ file: newFile, name: newFile.name, url: e.target.result }]);
      setFileDataURL(e.target.result); // This is asynchronous
    };

    try {
      const fileArrayBuffer = await newFile.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileArrayBuffer);
      const numPages = pdfDoc.getPageCount();

      if (numPages === 1) {
        toastr.error("Please select a PDF with more than one page.");
        resetState();
        return;
      }

      if (numPages > 10) {
        toastr.error("Selected PDF has more than 10 pages.");
        resetState();
        return;
      }

      setNumPages(numPages);

      const pageArray = Array.from(
        { length: numPages },
        (_, index) => index + 1
      );
      setPages(pageArray);
      setOriginalPages([...pageArray]);

      // Finally, read the file
      reader.readAsDataURL(newFile);
    } catch (err) {
      console.error("Failed to load PDF:", err);
      toastr.error("Failed to load PDF. Please try again.", "Error");
      resetState();
    }
  };

  // Reset state for error cases
  const resetState = () => {
    setFile(null);
    setFileDataURL(null);
    setNumPages(0);
    setPages([]);
    setOriginalPages([]);
  };

  // Handle PDF reordering
  const handleReorder = async () => {
    if (!file) {
      console.error("No file selected.");
      return;
    }

    if (JSON.stringify(originalPages) === JSON.stringify(pages)) {
      toastr.error("No reordering has been applied to the PDF.");
      setDownloadUrl(null);
      return;
    }

    try {
      const fileArrayBuffer = await file[0].file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(fileArrayBuffer);

      const newPdfDoc = await PDFDocument.create();

      for (let pageIndex of pages) {
        const [page] = await newPdfDoc.copyPages(pdfDoc, [pageIndex - 1]);
        newPdfDoc.addPage(page);
      }

      const pdfBytes = await newPdfDoc.save();
      const url = window.URL.createObjectURL(new Blob([pdfBytes]));
      setDownloadUrl(url);

      toastr.success("PDF reordered successfully!", "Success");
    } catch (err) {
      console.error("Failed to reorder PDF:", err);
      toastr.error("Failed to reorder PDF.", "Error");
    }
  };

  // Logging updated fileDataURL value to ensure it is passed correctly
  useEffect(() => {
    if (fileDataURL) {
      console.log("Updated fileDataURL:", fileDataURL);
    }
  }, [fileDataURL]);

  const handlePreview = () => {
    if (downloadUrl) {
      setShowPreview(true); // Enable preview mode
    } else {
      toastr.error("No reordered PDF available for preview.", "Error");
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages); // Set the total number of pages in the PDF
  };

  return (
    <div className="flex flex-col items-center pb-14 bg-[#EFEFEF] w-full ">
      {!file ? (
        <div className="w-full py-10 pt-20">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-5xl font-bold text-[#3F3F3F]">
              Reorder PDF for free
            </h2>
            <p className="leading-8 mt-9 text-lg">
              Reorder your PDF pages instantly with our easy-to-use tool. Upload
              a PDF document <br /> and rearrange its pages effortlessly before
              downloading the modified file.
            </p>
          </div>
          {/* UploadFile component for selecting PDFs */}
          <UploadFile onFilesSelected={handleFileSelected} useIcon={false} />
        </div>
      ) : downloadUrl && showPreview ? (
            <>
              <button
                onClick={() => setShowPreview(false)}
                className=" bg-red-300 hover:bg-red-400 text-white font-semibold py-[1.1rem] px-[3.2rem] mt-4 mb-10 rounded-full"
              >
                Close Preview
              </button>
              <div className="h-[700px] text-center overflow-y-scroll flex flex-col items-center mt-4">
                {/* PDF Preview Section: Render all pages of the merged PDF */}
                <Document
                  file={downloadUrl}
                  onLoadSuccess={onDocumentLoadSuccess}
                >
                  {Array.from(new Array(numPages), (el, index) => (
                    <Page
                      key={`page_${index + 1}`}
                      pageNumber={index + 1}
                      className="mb-4"
                    />
                  ))}
                </Document>
              </div>
            </>
          ): downloadUrl ? (
        <>
          <p className="text-green-600 font-medium mb-6 mt-10">
            Congratulations! Your pdf reordered.
          </p>
          <a
            href={downloadUrl}
            className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-16 rounded-full mt-4 shadow-md transition duration-300"
            download="reordered_file.pdf"
          >
            Download
          </a>
          <button
            onClick={handlePreview}
            className="bg-[#059C9C30] hover:bg-[#30aab1] border-2 border-[#117fae1e] text-white font-semibold py-4 px-[4.5rem] mt-5 rounded-full shadow-md transition duration-300"
          >
            Preview
          </button>

        
        </>
      ) : (
        <div className="w-full flex flex-col justify-center sm:[10px] md:mb-[70px]">
          <div className="flex flex-col justify-center items-center py-10 ">
            <button
              onClick={handleReorder}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold  py-[0.8rem] px-[3.8rem] rounded-full  text-center mt-4 "
            >
              Reorder
            </button>
          </div>

          {fileDataURL ? (
            <DraggablePage
              fileDataURL={fileDataURL} // Check here if fileDataURL is not null
              pages={pages}
              setPages={setPages}
            />
          ) : (
            <div className="w-full h-[350px] bg-[#efefef] py-24"></div>
          )}
        </div>
      )}
    </div>
  );
};

export default ReorderPdf;
