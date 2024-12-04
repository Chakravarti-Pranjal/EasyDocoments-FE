import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { PDFDocument } from "pdf-lib";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { RxCross2 } from "react-icons/rx";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import UploadFile from "./UploadFile";
import Loader from "./Loader";
import { analytics, logEvent } from "../Firebase";
import { useEffect } from "react";
import BreadCrumNavigation from "./BreadCrumNavigation";

// Set up pdfjs worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;

const Uploading = () => {
  window.scrollTo({ top: 0, behavior: "auto" });
  const [selectedFiles, setSelectedFiles] = useState([]); // Changed to store file details
  const [mergedPDFUrl, setMergedPDFUrl] = useState(null);
  const [showPreview, setShowPreview] = useState(false); // State for preview mode
  const [numPages, setNumPages] = useState(null); // State to track the number of pages in the PDF
  const [loading, setLoading] = useState(false); // State for loading indicator

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "uploading.web"); // Correct usage of logEvent
  }, []);

  const onFilesSelected = (files) => {
    const newFiles = Array.from(files).map((file) => ({
      file,
      name: file.name,
      url: URL.createObjectURL(file),
    }));

    setSelectedFiles((prevFiles) => [...prevFiles, ...newFiles]);
    setMergedPDFUrl(null);
    setShowPreview(false);
  };

  const handleRemoveFile = (index) => {
    const newSelectedFiles = [...selectedFiles];
    newSelectedFiles.splice(index, 1);
    setSelectedFiles(newSelectedFiles);
  };

  const handleMerge = async () => {
    try {
      const mergedPdf = await PDFDocument.create();

      for (const { file } of selectedFiles) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const copiedPages = await mergedPdf.copyPages(
          pdf,
          pdf.getPageIndices()
        );
        copiedPages.forEach((page) => mergedPdf.addPage(page));
      }

      const mergedPdfFile = await mergedPdf.save();
      const mergedPdfBlob = new Blob([mergedPdfFile], {
        type: "application/pdf",
      });
      const mergedPdfUrl = URL.createObjectURL(mergedPdfBlob);
      setMergedPDFUrl(mergedPdfUrl);
    } catch (error) {
      toastr.error("Failed to merge PDFs.", "Error");
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(selectedFiles);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setSelectedFiles(items);
  };

  const handlePreview = () => {
    if (mergedPDFUrl) {
      setShowPreview(true); // Enable preview mode
    } else {
      toastr.error("No merged PDF available for preview.", "Error");
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages); // Set the total number of pages in the PDF
    setLoading(false); // Hide loader once PDF is loaded
  };

  return (
    <div className="flex flex-col items-center relative min-h-[500px]  md:pt-0">
      <BreadCrumNavigation tool="Merge Pdf" top={0} route="/merge" />
      {selectedFiles.length < 1 ? (
        <div className="w-full py-20">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3F3F3F]">
              Merge your PDF for free
            </h2>
            <p className="md:leading-8 md:mt-9 mt-5 md:mx-0 mx-5  md:text-lg text-[12px]">
              Merge your PDFs for free, on the fly with our PDF merging tool.
              Combine multiple PDFs <br className="md:block hidden" /> into one
              seamless document and download instantly
            </p>
          </div>
          {/* Pass multiple file selection capability to UploadFile component */}
          <UploadFile
            onFilesSelected={onFilesSelected}
            useIcon={false}
            tool="/merge"
          />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[450px] pt-10 sm:pt-0">
          {mergedPDFUrl && showPreview ? (
            <>
              <button
                onClick={() => setShowPreview(false)}
                className=" bg-red-300 hover:bg-red-400 text-white font-semibold py-[1.1rem] px-[3.2rem] mt-5 mb-10 rounded-full"
              >
                Close Preview
              </button>

              <div className="w-full mb-5 h-[700px] overflow-y-scroll flex flex-col items-center mt-4">
                {/* PDF Preview Section: Render all pages of the merged PDF */}
                <Document
                  file={mergedPDFUrl}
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
                          ? 600
                          : document.body.clientWidth - 40
                      } // Adjust width based on screen size
                    />
                  ))}
                </Document>
              </div>
            </>
          ) : mergedPDFUrl ? (
            <>
              <p className="text-green-600 font-medium mb-6">
                Congratulations! Your pdf merged.
              </p>
              <a
                href={mergedPDFUrl}
                className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-16 rounded-full mt-4 shadow-md transition duration-300"
                download="merged.pdf"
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
          ) : loading ? (
            <Loader />
          ) : (
            <>
              <div className="flex items-center sm:mt-4 lg:mt-0 pt-16 md:pt-0">
                <button
                  className={`bg-gradient-to-r bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold mb-10 py-3 px-10 rounded-full shadow-md transition duration-300 ${
                    selectedFiles.length < 2
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                  onClick={handleMerge}
                  disabled={selectedFiles.length < 2}
                >
                  Merge Pdf
                </button>
              </div>

              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="pdfs" direction="horizontal">
                  {(provided) => (
                    <div
                      className="flex flex-wrap justify-center"
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                    >
                      {selectedFiles.map(({ name, url }, index) => (
                        <Draggable key={url} draggableId={url} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="relative group"
                            >
                              <div className="mx-2 bg-white border w-auto shadow-md rounded-lg p-4">
                                <button
                                  onClick={() => handleRemoveFile(index)}
                                  className="absolute top-0 right-1 opacity-0 group-hover:opacity-100 font-bold bg-[#C6C6C6] hover:bg-red-400 rounded-full p-1 z-20 text-white"
                                >
                                  <RxCross2 className="w-4 h-4" />
                                </button>

                                <Document file={url}>
                                  <Page pageNumber={1} width={250} />
                                </Document>
                              </div>
                              <div className="text-center text-sm mb-2 font-medium">
                                {name}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      {selectedFiles && (
                        <div className="mb-8 mx-2 flex items-center justify-center sm:w-[250px] w-[280px]">
                          <UploadFile
                            onFilesSelected={onFilesSelected}
                            useIcon={true}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </DragDropContext>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default Uploading;
