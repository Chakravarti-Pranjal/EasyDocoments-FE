import ValidatedFileInput from "./ValidateFileInput";
import React, { useState, useRef, useEffect } from "react";
import { DndContext } from "@dnd-kit/core";
import { pdfjs } from "react-pdf";
import { PDFDocument } from "pdf-lib";
import { useNavigate } from "react-router-dom";
import DraggableImage from "./ImagePopup";
import Loader from "../components/Loader";
import { analytics, logEvent } from "../Firebase";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;

const Addimage = () => {
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfPages, setPdfPages] = useState({});
  const [selectedImages, setSelectedImages] = useState({});
  const [imagePositions, setImagePositions] = useState({});
  const [imageSize, setImageSize] = useState({ width: 50, height: 50 });
  const [errorMessage, setErrorMessage] = useState(null);
  const pdfRef = useRef([]);
  const [fileDataUrl, setFileDataURL] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false); // New loading state
  const navigate = useNavigate();

  useEffect(() => {
    logEvent(analytics, "AddImagepage.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
    window.scrollTo(0, 0);
  }, [location]);

 

  const handleFileSelected = async (file) => {
    if (file) {
      setIsLoading(true);
      setPdfFile(file);
      setFileDataURL(file);
      const pdfData = await file.arrayBuffer();
      const pdf = await pdfjs.getDocument({ data: pdfData }).promise;
      const totalPages = pdf.numPages;

      const renderPage = async (pageIndex) => {
        const page = await pdf.getPage(pageIndex + 1);
        const viewport = page.getViewport({ scale: 1 });
        const canvas = document.createElement("canvas");
        const context = canvas.getContext("2d");
        canvas.height = viewport.height;
        canvas.width = viewport.width;
        await page.render({ canvasContext: context, viewport }).promise;
        return canvas.toDataURL();
      };

      const pages = await Promise.all(
        Array.from({ length: totalPages }, (_, i) => renderPage(i))
      );
      const pagesMap = pages.reduce((acc, dataUrl, index) => {
        acc[index] = dataUrl;
        return acc;
      }, {});
      setPdfPages(pagesMap);
      setIsLoading(false);
    }
  };

  const handleImageSelection = (e, pageIndex) => {
    const files = Array.from(e.target.files);
    const invalidFiles = files.filter((file) => file.type !== "image/png");

    if (invalidFiles.length > 0) {
      setErrorMessage(alert("Please select only PNG files."));
      return;
    }

    const newImages = files.map((file) => ({
      src: URL.createObjectURL(file),
      key: `${file.name}-${Date.now()}-${Math.random()}`,
    }));

    // Set the image position to the top-left corner (x: 0, y: 0)
    setSelectedImages((prevState) => ({
      ...prevState,
      [pageIndex]: [...(prevState[pageIndex] || []), ...newImages],
    }));

    setImagePositions((prevState) => ({
      ...prevState,
      [pageIndex]: [
        ...(prevState[pageIndex] || []),
        ...newImages.map(() => ({
          x: 0, // Top-left corner
          y: 81, // Top-left corner
        })),
      ],
    }));

    setErrorMessage(null);
    e.target.value = "";
  };

  const handleDragEnd = (event, pageIndex, imageIndex) => {
    const pageElement = pdfRef.current[pageIndex];
    const pageWidth = pageElement.offsetWidth;
    const pageHeight = pageElement.offsetHeight;

    const newX = Math.max(
      0,
      Math.min(
        imagePositions[pageIndex][imageIndex].x + event.delta.x,
        pageWidth - imageSize.width
      )
    );
    const newY = Math.max(
      0,
      Math.min(
        imagePositions[pageIndex][imageIndex].y + event.delta.y,
        pageHeight - imageSize.height
      )
    );

    setImagePositions((prevState) => {
      const updatedPositions = [...prevState[pageIndex]];
      updatedPositions[imageIndex] = { x: newX, y: newY };
      return { ...prevState, [pageIndex]: updatedPositions };
    });
  };

  const downloadPdfWithImage = async () => {
    if (!pdfFile) return;

    const noImagesAdded = Object.values(selectedImages).every(
      (pageImages) => pageImages.length === 0
    );

    if (noImagesAdded) {
      setErrorMessage("No images have been added to the PDF.");
      return;
    }

    const pdfDoc = await PDFDocument.load(await pdfFile.arrayBuffer());

    for (let i = 0; i < pdfDoc.getPageCount(); i++) {
      if (selectedImages[i]) {
        const page = pdfDoc.getPage(i);
        const { width, height } = page.getSize();

        const pageElement = pdfRef.current[i];
        const pageWidth = pageElement.offsetWidth;
        const pageHeight = pageElement.offsetHeight;

        for (let j = 0; j < selectedImages[i].length; j++) {
          const posXPercent = imagePositions[i][j]?.x / pageWidth;
          const posYPercent = imagePositions[i][j]?.y / pageHeight;
          const widthPercent = imageSize.width / pageWidth;
          const heightPercent = imageSize.height / pageHeight;

          const adjustedX = posXPercent * width;
          const adjustedY = posYPercent * height;
          const adjustedWidth = widthPercent * width;
          const adjustedHeight = heightPercent * height;

          const imageBytes = await fetch(selectedImages[i][j].src).then((res) =>
            res.arrayBuffer()
          );
          const image = await pdfDoc.embedPng(imageBytes);

          page.drawImage(image, {
            x: adjustedX,
            y: height - adjustedY - adjustedHeight,
            width: adjustedWidth,
            height: adjustedHeight,
          });
        }
      }
    }

    const pdfBytes = await pdfDoc.save();
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    setDownloadUrl(link.href);

    navigate("/download", {
      state: {
        file: fileDataUrl,
        downloadUrl: link.href,
        selectedImages,
        imagePositions,
        imageSize,
      },
    });
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center  bg-[#F5F5F5]">
        <button
          onClick={downloadPdfWithImage}
          className={`mt-10 ${
            !pdfFile ? "hidden" : ""
          } bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-2 sm:px-[65px] px-16 rounded-full`}
        >
          Apply
        </button>
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
        {/* PDF preview and image selection */}

        {!pdfFile ? (
          <div className="w-full bg-[#EFEFEF] py-10">
            <div className="w-full py-10 ">
              <div className="mx-auto text-center mb-10">
                <h2 className="text-5xl font-bold text-[#3F3F3F]">
                  Add your image for free
                </h2>
                <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mx-5 mt-5">
                  Add your free for free, on the fly with our PDF add image
                  tool. Combine multiple PDFs <br className="md:block hidden" />{" "}
                  into one seamless document and download instantly
                </p>
              </div>
              <ValidatedFileInput
                onFilesSelected={handleFileSelected}
                useIcon={false}
                onClick={window.scrollTo(0, 0)}
              />
            </div>
          </div>
        ) : isLoading ? (
          <Loader />
        ) : (
          <div className="pdf-preview">
            {Object.keys(pdfPages).map((index) => (
              <div
                key={index}
                className="pdf-page"
                style={{
                  position: "relative",
                  margin: 10,
                  textAlign: "center",
                }}
              >
                <label
                  htmlFor={`file-input-${index}`}
                  className={`bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-2 px-8 rounded-full my-5 inline-block`}
                >
                  Choose Image
                </label>
                <img
                  src={pdfPages[index]}
                  alt={`Page ${parseInt(index) + 1}`}
                  ref={(el) => (pdfRef.current[index] = el)}
                />

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageSelection(e, parseInt(index))}
                  style={{ display: "none" }}
                  id={`file-input-${index}`}
                  key={`file-input-${index}`} // Ensure the input re-renders
                  multiple
                />

                {selectedImages[index] &&
  selectedImages[index].map((image, imgIdx) => (
    <DndContext
      key={image.key}
      onDragEnd={(event) =>
        handleDragEnd(event, parseInt(index), imgIdx)
      }
    >
      <DraggableImage
        key={image.key}
        image={image} 
        position={imagePositions[index][imgIdx] || { x: 0, y: 0 }}
        size={imageSize} 
        pdfWidth={pdfRef.current[index]?.offsetWidth || 465} 
        pdfHeight={pdfRef.current[index]?.offsetHeight || 600} 
        setImageSize={(size) => {
          setImageSize(size);
          // Update image size if needed
        }}
        onRemove={(imageKey) => {
          // Logic to remove the image by its key
          setSelectedImages((prevImages) => {
            const updatedImages = { ...prevImages };
            updatedImages[index] = updatedImages[index].filter(
              (img) => img.key !== imageKey
            );
            return updatedImages;
          });
        }}
      />
    </DndContext>
  ))}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default Addimage;
