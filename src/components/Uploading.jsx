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

// Set up pdfjs worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

toastr.options = {
  closeButton: true,
  progressBar: true,
  timeOut: "3000",
  extendedTimeOut: "1000",
  preventDuplicates: true,
  newestOnTop: true,
};

const Uploading = () => {
  window.scrollTo({ top: 0, behavior: "auto" });
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [fileURLs, setFileURLs] = useState([]);
  const [mergedPDFUrl, setMergedPDFUrl] = useState(null);

  const onFilesSelected = (files) => {
    if (selectedFiles.length + files.length > 5) {
      toastr.warning("You can only select up to 5 PDF files.", "Warning");
      return;
    }

    setSelectedFiles((prevFiles) => [...prevFiles, ...files]);
    const newUrls = files.map((file) => URL.createObjectURL(file));
    setFileURLs((prevUrls) => [...prevUrls, ...newUrls]);
    setMergedPDFUrl(null); // Clear merged PDF URL when new files are selected
  };

  const handleRemoveFile = (index) => {
    const newSelectedFiles = [...selectedFiles];
    const newFileURLs = [...fileURLs];

    newSelectedFiles.splice(index, 1);
    newFileURLs.splice(index, 1);

    setSelectedFiles(newSelectedFiles);
    setFileURLs(newFileURLs);
  };

  const handleMerge = async () => {
    try {
      const mergedPdf = await PDFDocument.create();

      for (const file of selectedFiles) {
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

      toastr.success("PDF merged successfully!", "Success");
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

    const urlItems = Array.from(fileURLs);
    const [reorderedUrlItem] = urlItems.splice(result.source.index, 1);
    urlItems.splice(result.destination.index, 0, reorderedUrlItem);

    setFileURLs(urlItems);
  };

  return (
    <div className="flex flex-col items-center ">
      {selectedFiles.length < 1 ? (
        <div className="w-full  py-10">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-5xl font-bold text-[#3F3F3F]">
              Merge your PDF for free
            </h2>
            <p className="leading-8 mt-9 text-lg">
              Merge your PDFs for free, on the fly with our PDF merging tool.
              Combine multiple PDFs <br /> into one seamless document and
              download instantly
            </p>
          </div>
          <UploadFile onFilesSelected={onFilesSelected} useIcon={false} />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[550px]">
          <div className="flex items-center sm:mt-4">
            <button
              className={`bg-gradient-to-r bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold mb-10 py-2 px-10 rounded-full shadow-md transition duration-300 ${
                selectedFiles.length < 2 ? "opacity-50 cursor-not-allowed" : ""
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
                  {fileURLs.map((url, index) => (
                    <Draggable key={url} draggableId={url} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="relative mb-8 mx-2 bg-white shadow-md rounded-lg p-4"
                        >
                          <button
                            onClick={() => handleRemoveFile(index)}
                            className="absolute top-0 right-0 hover:text-red-700 bg-[#44B7BC] rounded-full p-1 z-20 text-white"
                          >
                            <RxCross2 className="w-5 h-5" />
                          </button>
                          <Document file={url}>
                            <Page pageNumber={1} width={250} />
                          </Document>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                  {selectedFiles.length < 5 && (
                    <div className="mb-8 mx-2 flex items-center justify-center sm:w-[250px] w-[280px]">
                      <UploadFile
                        onFilesSelected={onFilesSelected}
                        useIcon={true} // Ensure this prop is handled in FileInput
                      />
                    </div>
                  )}
                </div>
              )}
            </Droppable>
          </DragDropContext>

          {mergedPDFUrl && (
            <a
              href={mergedPDFUrl}
              className="bg-gradient-to-r bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-2 px-20 rounded-full mt-4 shadow-md transition duration-300"
              download="merged.pdf"
            >
              Download PDF
            </a>
          )}
        </div>
      )}
    </div>
  );
};

export default Uploading;
