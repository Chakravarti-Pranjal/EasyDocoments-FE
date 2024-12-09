import React, { useEffect, useState } from "react";
import UploadImage from "../components/UploadImage";
import { jsPDF } from "jspdf";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import { Document, Page } from "react-pdf";
import { RxCross2 } from "react-icons/rx";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { analytics, logEvent } from "../Firebase";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

// Set toastr options
toastr.options = {
  closeButton: true,
  progressBar: true,
  timeOut: "3000",
  extendedTimeOut: "1000",
  preventDuplicates: true,
  newestOnTop: true,
};

const ImageToPdf = () => {
  const [images, setImages] = useState([]);
  const [mergedPDFUrl, setMergedPDFUrl] = useState(null);
  const [showPreview, setShowPreview] = useState(false);
  const [numPages, setNumPages] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    logEvent(analytics, "imageTo pdf.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);
  const handleFilesSelected = (files) => {
    // if (images.length + files.length > 5) {
    //   toastr.warning("You can only select up to 5 images.", "Warning");
    //   return;
    // }

    const newFiles = Array.from(files).map((file) => ({
      file,
      name: file.name,
      url: URL.createObjectURL(file),
    }));

    setImages((prevImages) => [...prevImages, ...newFiles]);
    setMergedPDFUrl(null);
    setShowPreview(false);
  };

  const handleRemoveImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages);
  };

  const convertImagesToPdf = () => {
    const doc = new jsPDF();

    images.forEach((imageFile, index) => {
      const reader = new FileReader();
      reader.onload = function (event) {
        const imgData = event.target.result;
        doc.addImage(imgData, "JPEG", 10, 10, 180, 160); // Adjust size as necessary
        if (index < images.length - 1) {
          doc.addPage();
        }
        if (index === images.length - 1) {
          const pdfBlob = doc.output("blob");
          const pdfUrl = URL.createObjectURL(pdfBlob);
          setMergedPDFUrl(pdfUrl);
        }
      };
      reader.readAsDataURL(imageFile.file);
    });
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const items = Array.from(images);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    setImages(items);
  };

  const handlePreview = () => {
    if (mergedPDFUrl) {
      setShowPreview(true);
    } else {
      toastr.error("No PDF available for preview.", "Error");
    }
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-center w-full bg-[#EFEFEF] py-10  relative min-h-[500px]">
      <BreadCrumNavigation tool="ImageToPdf" top={2} route="image-to-pdf" />
      {images.length < 1 ? (
        <div className="w-full py-10">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-4xl md:text-6xl font-bold text-[#3F3F3F]">
              Images to PDF for free
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mx-3 mt-5">
              Convert your images to PDF instantly with our easy-to-use tool.
              Upload multiple images <br className="md:block hidden" /> and
              merge them into a single PDF document for seamless downloading.
            </p>
          </div>
          {/* UploadImage component for selecting images */}
          <UploadImage onFilesSelected={handleFilesSelected} useIcon={false} />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[450px]">
          {mergedPDFUrl && showPreview ? (
            <>
              <button
                onClick={() => setShowPreview(false)}
                className="my-5 bg-red-300 hover:bg-red-400 text-white font-semibold py-4 px-[3.3rem] rounded-full"
              >
                Close Preview
              </button>
              <div className="w-full h-[700px] overflow-y-scroll flex flex-col items-center mt-4">
                {/* PDF Preview Section */}
                <Document
                  file={mergedPDFUrl}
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
          ) : mergedPDFUrl ? (
            <>
              <p className="text-green-600 font-medium mb-6">
                Congratulations! Your image converted into Pdf.
              </p>
              <a
                href={mergedPDFUrl}
                className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-16 rounded-full mt-4 shadow-md transition duration-300"
                download="easyDocument_images.pdf"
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
            <>
              <div className="flex items-center sm:mt-4 lg:mt-0 pt-14 md:pt-0">
                <button
                  className={`bg-gradient-to-r bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold mb-10 py-3 px-10 rounded-full shadow-md transition duration-300 ${
                    images.length < 1 ? "opacity-50 cursor-not-allowed" : ""
                  }`}
                  onClick={convertImagesToPdf}
                  disabled={images.length < 1}
                >
                  Convert
                </button>
              </div>

              <DragDropContext onDragEnd={onDragEnd}>
                <Droppable droppableId="images" direction="horizontal">
                  {(provided) => (
                    <div
                      className="flex flex-wrap justify-center"
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                    >
                      {images.map(({ name, url }, index) => (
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
                                  onClick={() => handleRemoveImage(index)}
                                  className="absolute top-0 right-1 opacity-0 group-hover:opacity-100 font-bold bg-[#C6C6C6] hover:bg-red-400 rounded-full p-1 z-20 text-white"
                                >
                                  <RxCross2 className="w-4 h-4" />
                                </button>

                                <img
                                  src={url}
                                  alt={name}
                                  className="max-w-[250px] h-[355px] object-center object-contain"
                                />
                              </div>
                              <div className="text-center text-sm mb-2 font-medium">
                                {name}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                      {images.length && (
                        <div className="mb-8 mx-2 flex items-center justify-center sm:w-[250px] w-[280px]">
                          <UploadImage
                            onFilesSelected={handleFilesSelected}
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

export default ImageToPdf;
