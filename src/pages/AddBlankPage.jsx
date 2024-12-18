import React, { useEffect, useState } from "react";
import { PDFDocument } from "pdf-lib";
import UploadFile from "../components/UploadFile";
import { useLocation } from "react-router-dom";
import toastr from "toastr";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import { GoPlusCircle } from "react-icons/go";
import { FiMinusCircle } from "react-icons/fi";
import { analytics, logEvent } from "../Firebase";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

const AddBlankPage = () => {
  const { state } = useLocation();
  const [numPages, setNumPages] = useState(0);
  const [file, setFile] = useState(state?.file || null);
  const [modifiedPdfUrl, setModifiedPdfUrl] = useState("");
  const [pages, setPages] = useState([]);
  const [pdfDoc, setPdfDoc] = useState(null);
  const [isBlankPageAdded, setIsBlankPageAdded] = useState(false);
  const [pageSize, setPageSize] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [blankPageCount, setBlankPageCount] = useState(0);
  const [showApply, setShowApply] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (file) {
      initializePdf();
    }
  }, [file]);

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "AddBlankpage.web"); // Correct usage of logEvent
  }, []);

  const initializePdf = async () => {
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const existingPdfBytes = new Uint8Array(reader.result);
        const loadedPdfDoc = await PDFDocument.load(existingPdfBytes, {
          ignoreEncryption: true,
        });
        setPdfDoc(loadedPdfDoc);
        setNumPages(loadedPdfDoc.getPageCount());
        setPages(
          Array.from(
            { length: loadedPdfDoc.getPageCount() },
            (_, index) => index + 1
          )
        );

        const firstPage = loadedPdfDoc.getPage(0);
        const { width, height } = firstPage.getSize();
        setPageSize({ width, height });

        const pdfBytes = await loadedPdfDoc.save();
        const pdfBlob = new Blob([pdfBytes], { type: "application/pdf" });
        const pdfUrl = URL.createObjectURL(pdfBlob);
        setModifiedPdfUrl(pdfUrl);
      } catch (e) {
        toastr.error(
          "Failed to process the PDF. It might be protected.",
          "Error"
        );
      }
    };
    reader.readAsArrayBuffer(file);
  };

  const handleAddBlankPage = async () => {
    if (pdfDoc && pageSize) {
      pdfDoc.addPage([pageSize.width, pageSize.height]);
      setPages([...pages, `blank_${pages.length + 1}`]);

      setShowApply(true);

      const pdfBytes = await pdfDoc.save();
      const pdfBlob = new Blob([pdfBytes], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(pdfBlob);
      setModifiedPdfUrl(pdfUrl);

      toastr.success("Blank page added successfully!", "Success");
    }
  };

  const blankPage = async (pageIndex) => {
    if (pdfDoc && pageSize) {
      // Create a new PDF document to add pages beside the existing ones
      const newPdfDoc = await PDFDocument.create();

      // Iterate over all the pages in the existing PDF
      const totalPages = pdfDoc.getPageCount();

      for (let i = 0; i < totalPages; i++) {
        const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [i]);
        // Add the copied page to the new PDF
        newPdfDoc.addPage(copiedPage);

        // Only add a blank page after the page at pageIndex
        if (i === pageIndex) {
          newPdfDoc.addPage([pageSize.width, pageSize.height]);
          // Increment the blank page count and add to the pages array
          setBlankPageCount((prevCount) => prevCount + 1);
          setPages((prevPages) => [
            ...prevPages.slice(0, pageIndex + 1),
            `blank_${blankPageCount + 1}`,
            ...prevPages.slice(pageIndex + 1),
          ]);
        }
      }

      // Save the updated PDF with the blank page inserted
      const pdfBytes = await newPdfDoc.save();
      const pdfBlob = new Blob([pdfBytes], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(pdfBlob);

      setModifiedPdfUrl(pdfUrl);
      setShowApply(true);
      toastr.success("Blank page added successfully!", "Success");
    }
  };

  const removeBlankPage = (index) => {
    setBlankPageCount((prevCount) => Math.max(prevCount - 1, 0)); // Decrease the blank page count
    setPages((prevPages) => prevPages.filter((_, i) => i !== index)); // Remove the blank page from the pages array
    toastr.success("Blank page removed successfully!", "Success");
  };

  const handleDownloadPdf = async () => {
    if (pdfDoc) {
      // Create a new PDF document to store the reordered pages
      const reorderedPdfDoc = await PDFDocument.create();

      // Iterate over the pages array, which now reflects the dragged order
      for (const pageNumber of pages) {
        if (typeof pageNumber === "number") {
          // Copy the existing page from the original document
          const [copiedPage] = await reorderedPdfDoc.copyPages(pdfDoc, [
            pageNumber - 1, // Adjust index (0-based)
          ]);
          reorderedPdfDoc.addPage(copiedPage);
        } else if (
          typeof pageNumber === "string" &&
          pageNumber.startsWith("blank")
        ) {
          // Add a blank page at the correct position
          reorderedPdfDoc.addPage([pageSize.width, pageSize.height]);
        }
      }

      // Save the reordered PDF document
      const pdfBytes = await reorderedPdfDoc.save();
      const pdfBlob = new Blob([pdfBytes], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(pdfBlob);

      // Trigger download
      const link = document.createElement("a");
      link.href = pdfUrl;
      link.download = "modified_pdf_with_blank_pages.pdf";
      link.click();
      URL.revokeObjectURL(pdfUrl); // Clean up the URL
    }
  };

  const handleFileSelected = (files) => {
    if (files.length > 1) {
      toastr.warning("You can only select one PDF file.", "Warning");
      return;
    }
    const newFile = files[0];
    setFile(newFile);
  };

  const handlePreview = async () => {
    if (!pdfDoc) {
      toastr.error("No modified PDF available for preview.", "Error");
      return;
    }

    try {
      // Create a new PDF document for preview based on the reordered pages
      const reorderedPdfDoc = await PDFDocument.create();

      // Loop through the pages array and add the correct pages (including blank pages) to the new document
      for (const pageNumber of pages) {
        if (typeof pageNumber === "number") {
          const [copiedPage] = await reorderedPdfDoc.copyPages(pdfDoc, [
            pageNumber - 1,
          ]);
          reorderedPdfDoc.addPage(copiedPage);
        } else if (
          typeof pageNumber === "string" &&
          pageNumber.startsWith("blank")
        ) {
          reorderedPdfDoc.addPage([pageSize.width, pageSize.height]);
        }
      }

      // Save the newly ordered PDF document
      const pdfBytes = await reorderedPdfDoc.save();
      const pdfBlob = new Blob([pdfBytes], { type: "application/pdf" });
      const pdfUrl = URL.createObjectURL(pdfBlob);

      // Set the new PDF for preview
      setModifiedPdfUrl(pdfUrl);
      setShowPreview(true);
    } catch (error) {
      toastr.error("Failed to generate PDF for preview.", "Error");
    }
  };

  const handleOnDragEnd = (result) => {
    const { destination, source } = result;

    if (!destination || destination.index === source.index) return;

    const reorderedPages = Array.from(pages);
    const [removed] = reorderedPages.splice(source.index, 1);
    reorderedPages.splice(destination.index, 0, removed);

    setPages(reorderedPages);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-center pb-14  bg-[#EFEFEF] w-full font-[inter] relative">
      <BreadCrumNavigation
        tool="Add Blank Page"
        top={2}
        route="/add-blank-page"
      />
      {!file ? (
        <div className="w-full py-10 pt-20">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-4xl md:text-6xl font-bold text-[#3F3F3F] mx-4">
              Add Blank Page for free
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mx-5 mt-5">
              Add blank pages to your PDFs for free, quickly and effortlessly
              with our PDF editing tool. Adjust the orientation{" "}
              <br className="lg:block hidden" /> of your PDF pages, insert blank
              pages, and download the modified document instantly.
            </p>
          </div>
          <UploadFile onFilesSelected={handleFileSelected} />
        </div>
      ) : isBlankPageAdded && showPreview ? (
        <>
          <button
            onClick={() => setShowPreview(false)}
            className="bg-red-300 hover:bg-red-400 text-white font-semibold py-[1.1rem] px-[3.2rem] my-8 rounded-full mt-20 sm:mt-0"
          >
            Close Preview
          </button>
          <div className=" h-[700px] overflow-y-scroll flex flex-col items-center mt-4">
            <Document
              file={modifiedPdfUrl}
              onLoadSuccess={onDocumentLoadSuccess}
            >
              {pages.map((page, index) =>
                typeof page === "string" && page.startsWith("blank") ? (
                  <div
                    key={`blank_page_${index}`}
                    className="w-full h-[800px] bg-white flex items-center justify-center border border-dashed border-gray-400 mb-4"
                  ></div>
                ) : (
                  <Page
                    key={`page_${index + 1}`}
                    pageNumber={index + 1}
                    className="mb-4"
                  />
                )
              )}
            </Document>
          </div>
        </>
      ) : isBlankPageAdded ? (
        <>
          <div
            className={`flex flex-col items-center justify-center sm:mb-3 ${
              !showPreview ? "min-h-[550px]" : ""
            }`}
          >
            <p className="text-green-600 font-medium mb-6 mt-10">
              Congratulations! Blank page added.
            </p>
            <button
              onClick={handleDownloadPdf}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-16 rounded-full mt-4 shadow-md transition duration-300"
            >
              Download
            </button>
            <button
              onClick={handlePreview}
              className="bg-[#059C9C30] hover:bg-[#30aab1] border-2 border-[#117fae1e] text-white font-semibold py-[0.9rem] px-[4.5rem] mt-5 rounded-full shadow-md transition duration-300"
            >
              Preview
            </button>
          </div>
        </>
      ) : (
        <div className="pt-12 md:pt-0 text-center flex flex-col items-center justify-center">
          <button
            onClick={handleAddBlankPage}
            className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-16 rounded-full mt-8 shadow-md transition duration-300"
          >
            Add Blank Page
          </button>

          {showApply ? (
            <button
              onClick={() => setIsBlankPageAdded(true)}
              className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-[6.5rem] rounded-full mb-8 mt-5 shadow-md transition duration-300"
            >
              Apply
            </button>
          ) : (
            <button className="bg-[#44B7BC] hover:bg-[#30aab1] opacity-50 cursor-not-allowed text-white font-semibold py-4 px-[6.5rem] rounded-full mb-8 mt-5 shadow-md transition duration-300">
              Apply
            </button>
          )}

          <div className="flex flex-col flex-wrap  text-center min-h-[450px]">
            <div className="p-4 flex flex-wrap justify-center">
              {modifiedPdfUrl && pages.length > 0 && (
                <DragDropContext onDragEnd={handleOnDragEnd}>
                  <Droppable droppableId="droppable" direction="horizontal">
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        className="text-center"
                      >
                        <Document file={modifiedPdfUrl}>
                          {pages.map((pageNumber, index) => (
                            <Draggable
                              key={pageNumber}
                              draggableId={pageNumber.toString()}
                              index={index}
                            >
                              {(provided) => (
                                <div
                                  ref={provided.innerRef}
                                  {...provided.draggableProps}
                                  {...provided.dragHandleProps}
                                  className="m-3 p-0 border-2 border-white bg-white inline-block rounded-md cursor-pointer shadow-lg overflow-hidden w-[250px] h-[320px] relative "
                                >
                                  <div className="flex items-center justify-center w-full h-full">
                                    {typeof pageNumber === "string" &&
                                    pageNumber.startsWith("blank") ? (
                                      // Render a custom blank page placeholder
                                      <div className="w-full h-full bg-white flex items-center justify-center border border-dashed border-gray-400">
                                        <span className="text-gray-500">
                                          Blank Page
                                        </span>
                                      </div>
                                    ) : (
                                      // Render actual PDF pages
                                      <Page
                                        pageNumber={pageNumber}
                                        width={190}
                                      />
                                    )}
                                    {typeof pageNumber === "string" &&
                                    pageNumber.startsWith("blank") ? (
                                      <FiMinusCircle
                                        className="text-3xl absolute right-0 text-[#7A7A7A] cursor-pointer"
                                        onClick={() => removeBlankPage(index)} // Remove blank page on click
                                      />
                                    ) : (
                                      <GoPlusCircle
                                        className="text-3xl absolute right-0 text-[#7A7A7A] cursor-pointer"
                                        onClick={() => blankPage(index)} // Add blank page after this one
                                      />
                                    )}
                                  </div>
                                  <div className="absolute bottom-1 w-full text-center text-sm">
                                    {pageNumber}
                                  </div>
                                </div>
                              )}
                            </Draggable>
                          ))}
                        </Document>

                        {provided.placeholder}
                      </div>
                    )}
                  </Droppable>
                </DragDropContext>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddBlankPage;
