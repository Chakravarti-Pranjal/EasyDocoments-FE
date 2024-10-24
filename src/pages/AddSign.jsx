import ValidatedFileInput from "./ValidateFileInput";
import React, { useState, useRef, useEffect } from "react";
import { DndContext } from "@dnd-kit/core";
import { pdfjs } from "react-pdf";
import { PDFDocument } from "pdf-lib";
import { useNavigate } from "react-router-dom";
import DraggableImage from "./ImagePopup";
import Loader from "../components/Loader";
import toastr from "toastr";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/legacy/build/pdf.worker.min.mjs`;

const AddSign = () => {
  const [pdfFile, setPdfFile] = useState(null);
  const [pdfPages, setPdfPages] = useState({});
  const [selectedImages, setSelectedImages] = useState({});
  const [imagePositions, setImagePositions] = useState({});
  const [imageSize, setImageSize] = useState({ width: 50, height: 50 });
  const [currImage,setcurrImage]=useState('')
  const [errorMessage, setErrorMessage] = useState(null);
  const pdfRef = useRef([]);
  const [fileDataUrl, setFileDataURL] = useState(null);
  const [downloadUrl, setDownloadUrl] = useState(null);
  const [isLoading, setIsLoading] = useState(false); // New loading state
  const [selectedImageForPopup, setSelectedImageForPopup] = useState(null);
  const [popupPageIndex, setPopupPageIndex] = useState(null);
  const [selectedOption, setSelectedOption] = useState(true); // Track image option (original/transparent)
  const [isImageLoading, setIsImageLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pdfFile]);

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

  //  handling the image file type
  const handleImageSelection = (e, pageIndex) => {
    const files = Array.from(e.target.files);

    const unsupportedFiles = files.filter((file) => {
      const validImageFileType = ["image/jpeg", "image/png", "image/jpg"]; // supported image file type
      return !validImageFileType.includes(file.type);
    });

    if (unsupportedFiles.length > 0) {
      toastr.error(
        "Unsupported file type! Please upload images only (JPEG, PNG, JPG)."
      );
      return;
    }

    const newImage = {
      src: URL.createObjectURL(files[0]), // Take the first selected image
      key: `${files[0].name}-${Date.now()}-${Math.random()}`,
      file: files[0], // Store the file for transparency processing
    };

    setSelectedImageForPopup(newImage);
    setPopupPageIndex(pageIndex);

    e.target.value = ""; // Reset file input
  };

  const makeImageTransparent = async (imageFile) => {
    setIsImageLoading(true); // Start loader
    try {
      const img = new Image();
      img.src = URL.createObjectURL(imageFile);

      return new Promise((resolve, reject) => {
        img.onload = () => {
          // Set up canvas
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");

          // Draw the image on canvas
          ctx.drawImage(img, 0, 0);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imageData.data;

          // Remove background (e.g., set white pixels to transparent)
          for (let i = 0; i < data.length; i += 4) {
            if (data[i] > 200 && data[i + 1] > 200 && data[i + 2] > 200) {
              data[i + 3] = 0; // Set alpha to 0 (transparent)
            }
          }

          ctx.putImageData(imageData, 0, 0);
          // Create a new Blob URL for the modified image
          const blob = canvas.toDataURL("image/png");
          resolve(blob);
        };

        img.onerror = (error) => {
          console.error("Error loading image:", error);
          alert("Failed to process image. Please try again.");
          reject(error);
        };
      });
    } catch (error) {
      console.error("Error removing background:", error);
      alert("Failed to remove background. Please try again.");
      return null;
    } finally {
      setIsImageLoading(false); // Stop loader
    }
  };

  const handleApplyImage = async (option) => {
    let appliedImage = { ...selectedImageForPopup };

    if (option === "transparent") {
      const transparentImageUrl = await makeImageTransparent(
        selectedImageForPopup.file
      );

      if (transparentImageUrl) {
        appliedImage.src = transparentImageUrl;
      } else {
        alert("Failed to apply transparent background.");
        return;
      }
    }

    // Store the final image URL
    setSelectedImages((prevState) => ({
      ...prevState,
      [popupPageIndex]: [...(prevState[popupPageIndex] || []), appliedImage],
    }));

    setImagePositions((prevState) => ({
      ...prevState,
      [popupPageIndex]: [...(prevState[popupPageIndex] || []), { x: 0, y: 0 }],
    }));
    setErrorMessage(null);
    setSelectedImageForPopup(null);
    setPopupPageIndex(null);
  };

  const handleDragEnd = (event, pageIndex, imageIndex) => {
    document.body.style.overflow = "";
    const pageElement = pdfRef.current[pageIndex];
    const pageWidth = pageElement.offsetWidth;
    const pageHeight = pageElement.offsetHeight;

    const currentImageWidth = imageSize.width;
    const currentImageHeight = imageSize.height;

    // Calculate new positions, making sure they stay within the page bounds
    const newX = Math.max(
      0,
      Math.min(
        imagePositions[pageIndex][imageIndex].x + event.delta.x,
        pageWidth - currentImageWidth // Ensure it doesn't go out of page width
      )
    );
    const newY = Math.max(
      0,
      Math.min(
        imagePositions[pageIndex][imageIndex].y + event.delta.y,
        pageHeight - currentImageHeight // Ensure it doesn't go out of page height
      )
    );

    // Update positions
    setImagePositions((prevState) => {
      const updatedPositions = [...prevState[pageIndex]];
      updatedPositions[imageIndex] = { x: newX, y: newY };
      return { ...prevState, [pageIndex]: updatedPositions };
    });
  };
  // Update positions
  setImagePositions((prevState) => {
    const updatedPositions = [...prevState[pageIndex]];
    updatedPositions[imageIndex] = { x: newX, y: newY };
    setcurrImage({ x: newX, y: newY })
    return { ...prevState, [pageIndex]: updatedPositions };
  });
};


  const handleDragStart = () => {
    document.body.style.overflow = "hidden"; // Disable scrolling
  };

  const downloadPdfWithImage = async () => {
    if (!pdfFile) return;

    // handling the error when no image is selected -Anshul
    const imagesExist = Object.keys(selectedImages).some(
      (pageIndex) =>
        selectedImages[pageIndex] && selectedImages[pageIndex].length > 0
    );

    if (!imagesExist) {
      setErrorMessage("No images have been added to the PDF.");
      return;
    }
    setErrorMessage(null);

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

          // Fetch the final image to embed
          const imageBytes = await fetch(selectedImages[i][j].src).then((res) =>
            res.arrayBuffer()
          );
          const image = await pdfDoc.embedPng(imageBytes);

          // Draw the image on the page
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
// console.log(imageSize,"hjk")
    navigate("/download", {
      state: {
        file: fileDataUrl,
        downloadUrl: link.href,
        selectedImages,
        imagePositions,
        imageSize,
        currImage
      },
    });
  };

  //  handle remove image from PDF
  const removeImage = (pageIndex, imageKey) => {
    setSelectedImages((prevImages) => {
      const updatedImages = { ...prevImages };
      updatedImages[pageIndex] = updatedImages[pageIndex].filter(
        (img) => img.key !== imageKey
      );
      if (updatedImages[pageIndex].length === 0) {
        delete updatedImages[pageIndex]; // Optionally delete the page key if no images are left
      }
      return updatedImages;
    });

    //  Debugging Alert
    //alert("Image removed");

    setImagePositions((prevPositions) => {
      const updatedPositions = { ...prevPositions };
      updatedPositions[pageIndex] = updatedPositions[pageIndex].filter(
        (_, index) => selectedImages[pageIndex][index].key !== imageKey
      );

      if (updatedPositions[pageIndex].length === 0) {
        delete updatedPositions[pageIndex]; // Optionally delete the page key if no positions are left
      }
      return updatedPositions;
    });
  };

  return (
    <>
      <div className="flex flex-col items-center justify-center  bg-[#F5F5F5] relative overflow-x-hidden">
        {isImageLoading && (
          <div className="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50">
            <Loader />
          </div>
        )}
        {selectedImageForPopup && (
          <div className="fixed inset-0 bg-gray-800 bg-opacity-75 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative">
              <h3 className="text-xl font-semibold text-gray-700 mb-4">
                Select Image
              </h3>

              {/* Image Preview */}
              <div className="w-full flex justify-center mb-4">
                <img
                  src={selectedImageForPopup.src}
                  alt="Preview"
                  className="object-contain h-40 w-full"
                />
              </div>

              {/* Buttons for selecting original or transparent */}
              <div className="flex justify-between mb-4">
                <button
                  onClick={() => setSelectedOption("original")}
                  className={`${
                    selectedOption === "original"
                      ? "bg-blue-700"
                      : "bg-blue-500"
                  } hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300`}
                >
                  Original
                </button>
                <button
                  onClick={() => setSelectedOption("transparent")}
                  className={`${
                    selectedOption === "transparent"
                      ? "bg-teal-700"
                      : "bg-teal-500"
                  } hover:bg-teal-600 text-white font-semibold py-2 px-4 rounded-lg transition duration-300`}
                >
                  Transparent
                </button>
              </div>

              {/* Apply Button */}
              <div className="flex justify-center">
                <button
                  onClick={async () => {
                    if (selectedOption) await handleApplyImage(selectedOption); // Apply selected image
                  }}
                  className="bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-6 rounded-lg transition duration-300"
                >
                  Apply
                </button>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedImageForPopup(null)} // Close modal on X click
                className="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        )}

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
                  Add Your Sign for free
                </h2>
                <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mx-5 mt-5">
                  Add your sign for free, on the fly with our PDF add image
                  tool. Combine multiple PDFs <br className="md:block hidden" />{" "}
                  into one seamless document and download instantly
                </p>
              </div>
              <ValidatedFileInput
                onFilesSelected={handleFileSelected}
                useIcon={false}
                //onClick={window.scrollTo(0, 0)}
              />
            </div>
          </div>
        ) : isLoading ? (
          <Loader />
        ) : (
          <div className="pdf-preview-container">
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
                  <div className="relative ">
                    <img
                      src={pdfPages[index]}
                      alt={`Page ${parseInt(index) + 1}`}
                      ref={(el) => (pdfRef.current[index] = el)}
                    />
         <div className="pdf-preview-container">
           <div className="pdf-preview">
            {Object.keys(pdfPages).map((index) => (
              <div
                key={index}
                className="pdf-page"
                style={{
                  position: "relative",
                  marginBottom: 10,
                  textAlign: "center",
                }}
              >
                <label
                  htmlFor={`file-input-${index}`}
                  className={`bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-2 px-8 rounded-full mb-5 inline-block`}
                >
                  Choose Image
                </label>
                <div className="relative ">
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
                          onDragStart={handleDragStart}
                          onDragEnd={(event) =>
                            handleDragEnd(event, parseInt(index), imgIdx)
                          }
                        >
                          <DraggableImage
                            image={image} // Ensure each DraggableImage has a unique key
                            position={
                              imagePositions[index][imgIdx] || { x: 0, y: 0 }
                            }
                            size={imageSize}
                            pdfWidth={465}
                            pdfHeight={610}
                            onRemove={() =>
                              removeImage(parseInt(index), image.key)
                            }
                          />
                        </DndContext>
                      ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
                {selectedImages[index] &&
                  selectedImages[index].map((image, imgIdx) => (
                    <DndContext
                      key={image.key}
                      onDragStart={handleDragStart}
                      onDragEnd={(event) =>
                        handleDragEnd(event, parseInt(index), imgIdx)
                      }
                    >
                      <DraggableImage
                        image={image} // Ensure each DraggableImage has a unique key
                        position={
                          imagePositions[index][imgIdx] || { x: 0, y:0}
                        }
                        size={imageSize}
                        setImageSize={setImageSize}
                        pdfWidth={465}  
                        pdfHeight={610}
                        onRemove={() => removeImage(parseInt(index), image.key)}
                      />
                    </DndContext>
                  ))}
                </div>
              </div>
            ))}
          </div>
         </div>
        )}
      </div>
    </>
  );
};

export default AddSign;
