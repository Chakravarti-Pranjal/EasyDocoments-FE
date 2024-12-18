import React, { useEffect, useState, useRef } from "react";
import ValidatedFileInput from "../ValidateFileInput";
import Loader from "../../components/Loader";
import BreadCrumNavigation from "../../components/BreadCrumNavigation";
import { Document, Page } from "react-pdf";
import Draggable from "react-draggable";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaUndoAlt } from "react-icons/fa";
import { PDFDocument, rgb } from "pdf-lib";
import Sign from "./Sign";
import { ResizableBox } from "react-resizable";
import { useNavigate } from "react-router-dom";

const FillAndSign = () => {
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [loading, setLoading] = useState(false);
  const [numPages, setNumPages] = useState(null);
  const [active, setActive] = useState("Form");
  const [inputFields, setInputFields] = useState([]); // Store input field positions
  const [signatures, setSignatures] = useState([]); // Store signatures
  const [isAddingInput, setIsAddingInput] = useState(false); // Track if we are in add input mode
  const [isAddingSign, setIsAddingSign] = useState(false); // Track if we are in sign mode
  const [activeField, setActiveField] = useState(null); // Track active input field for toolbar
  const [showSignModal, setShowSignModal] = useState(false); // Show/hide sign modal
  const [hasChanges, setHasChanges] = useState(false);
  const [activeSignature, setActiveSignature] = useState(null);
  const [modifiedPdf, setModifiedPdf] = useState(null);

  const navigate = useNavigate();
  const modalRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (modalRef.current && !modalRef.current.contains(event.target)) {
        setShowSignModal(false); // Hide the modal
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showSignModal]);

  // Handle file upload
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

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setLoading(false);
  };

  // Handle click on the PDF page to add input fields or signature
  const handlePageClick = (pageNumber, e) => {
    const pageRect = e.target.getBoundingClientRect(); // Get the bounding rect of the rendered page
    console.log("pageRect : ", pageRect);
    const renderedPageWidth = pageRect.width; // Get the width of the rendered page
    console.log("renderedPageWidth : ", renderedPageWidth);
    const renderedPageHeight = pageRect.height; // Get the height of the rendered page
    console.log("renderedPageHeight : ", renderedPageHeight);

    const pdfPageWidth = 792; // Default PDF page width in points (you can dynamically fetch this from the PDF metadata)
    const pdfPageHeight = 1122; // Default PDF page height in points (adjust if needed)

    const scaleX = pdfPageWidth / renderedPageWidth; // Calculate the scale factor for width
    console.log("scaleX : ", scaleX);
    const scaleY = pdfPageHeight / renderedPageHeight; // Calculate the scale factor for height
    console.log("scaleY : ", scaleY);

    // Calculate the actual x and y coordinates, adjusting for the scale
    const x = (e.clientX - pageRect.left) * scaleX;
    const y = (e.clientY - pageRect.top) * scaleY;

    console.log("Adjusted x:", x);
    console.log("Adjusted y:", y);

    // Check if we are adding a signature
    if (isAddingSign && signatures.length > 0) {
      const updatedSignatures = [...signatures];
      const lastSignatureIndex = updatedSignatures.length - 1;

      // Update the last signature with the click position and page number
      updatedSignatures[lastSignatureIndex] = {
        ...updatedSignatures[lastSignatureIndex],
        x,
        y,
        pageNumber,
        id: Date.now(),
      };

      setSignatures(updatedSignatures);
      setIsAddingSign(false);
      return;
    }

    // Check if we are adding input fields
    if (isAddingInput && activeField === null) {
      setInputFields([
        ...inputFields,
        { x, y, value: "", pageNumber, id: Date.now() },
      ]);

      console.log(" inputFields : ", inputFields);

      setHasChanges(true); // Mark changes when input is added
      return;
    } else {
      setActiveField(null);
    }
  };

  // Handle input field text changes
  const handleInputChange = (idx, content) => {
    const updatedFields = [...inputFields];
    updatedFields[idx].value = content;
    setInputFields(updatedFields);
  };

  // Remove a specific input field
  const handleDeleteInput = (id) => {
    const updatedFields = inputFields.filter((field) => field.id !== id);
    setInputFields(updatedFields);
    setActiveField(null);
  };

  // Undo the last added input field or signature
  const handleUndo = () => {
    if (active === "Form") {
      const updatedFields = [...inputFields];
      if (updatedFields.length > 0) {
        updatedFields.pop(); // Remove the last input field
        setInputFields(updatedFields);
      }
    } else if (active === "Sign") {
      const updatedSignatures = [...signatures];
      if (updatedSignatures.length > 0) {
        updatedSignatures.pop(); // Remove the last signature
        setSignatures(updatedSignatures);
      }
    }
  };

  // Handle signature upload
  const handleSignatureUpload = (signature) => {
    if (isAddingSign) {
      const signatureData = {
        id: Date.now(), // Assign a unique id to each signature
        src: signature, // Signature image source (Base64 or URL)
        x: 10, // Initial x position (will be updated when placed)
        y: 10, // Initial y position (will be updated when placed)
        pageNumber: null, // Default page number (updated when clicked on a page)
      };

      console.log(signatureData);

      setSignatures([...signatures, signatureData]);
      setShowSignModal(false); // Close the signature modal
    }
  };

  const handleDeleteSignature = (id) => {
    // Check if the signature ID exists before proceeding
    const updatedSignatures = signatures.filter((sig) => sig.id !== id);

    // Ensure that the state is only updated if a signature was removed
    if (updatedSignatures.length !== signatures.length) {
      setSignatures(updatedSignatures);
    }
  };

  // Apply changes to the PDF
  const handleApplyChanges = async () => {
    if (!file) return;

    try {
      const existingPdfBytes = await fetch(fileDataURL).then((res) =>
        res.arrayBuffer()
      );
      const pdfDoc = await PDFDocument.load(existingPdfBytes);

      const pages = pdfDoc.getPages();

      // Add text fields
      inputFields.forEach((field) => {
        const page = pages[field.pageNumber - 1];

        const xPos = field.x;
        const yPos = page.getHeight() - field.y - 20; // Adjust y-coordinate

        // Log the text field positions
        console.log(
          `Text field added on page ${field.pageNumber} at (x: ${xPos}, y: ${yPos}) with value: ${field.value}`
        );

        page.drawText(field.value, {
          x: xPos,
          y: yPos,
          size: 12,
          color: rgb(0, 0, 0),
        });
      });

      // Add signatures
      for (let sig of signatures) {
        if (!sig.pageNumber) {
          console.error("Signature has no page number:", sig);
          continue;
        }

        const page = pages[sig.pageNumber - 1];
        const imgBytes = await fetch(sig.src).then((res) => res.arrayBuffer());

        try {
          const img = await pdfDoc.embedPng(imgBytes); // Ensure the signature is PNG format
          const signatureDims = img.scale(0.1); // Scale the signature

          // Calculate signature position
          const sigX = sig.x;
          const sigY = page.getHeight() - sig.y - signatureDims.height;

          // Log the signature positions
          console.log(
            `Signature added on page ${
              sig.pageNumber
            } at (x: ${sigX}, y: ${sigY}), width: ${
              sig.width || signatureDims.width
            }, height: ${sig.height || signatureDims.height}`
          );

          page.drawImage(img, {
            x: sigX, // X position on the page
            y: sigY, // Y position on the page, considering height
            width: sig.width || signatureDims.width, // Use scaled width or default to signatureDims
            height: sig.height || signatureDims.height, // Use scaled height or default to signatureDims
          });
        } catch (error) {
          console.error("Failed to embed signature image:", error);
        }
      }

      const pdfBytes = await pdfDoc.save();
      const blob = new Blob([pdfBytes], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);

      setModifiedPdf(url);

      // Navigate to the DownloadForm component
      navigate("/download-form", { state: { modifiedPdf: url } });
    } catch (error) {
      console.error("Error applying changes to the PDF:", error);
    }
  };

  return (
    <div
      className="flex flex-col items-center justify-center bg-[#EFEFEF] relative min-h-[550px]"
      onClick={() => setActiveField(null)} // Hide toolbar on clicking outside
    >
      <BreadCrumNavigation tool="Fill-&-Sign" top="2" />
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#F5F5F5] bg-opacity-75 z-50">
          <Loader />
        </div>
      )}

      {!file ? (
        <div className="w-full py-14">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-[38px] md:text-5xl font-bold text-[#3F3F3F]">
              Fill & Sign PDF
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mt-5 mx-5">
              Digitally sign PDFs. Complete and submit forms quickly
            </p>
          </div>
          <ValidatedFileInput
            onFilesSelected={handleFileSelected}
            useIcon={false}
          />
        </div>
      ) : (
        <div className="mt-10 relative">
          <div className="flex flex-col md:flex-row items-center justify-center text-center ">
            <div className="border rounded-full py-3 text-lg my-8 font-semibold bg-white">
              <span
                onClick={() => {
                  setActive("Form");
                  setIsAddingInput(true); // Enable add input mode
                  setIsAddingSign(false); // Disable sign mode
                  setShowSignModal(false); // Hide sign modal when switching back to Form
                  setActiveField(null); // Reset active field
                }}
                className={`px-8 border-r py-4 rounded-tl-full rounded-bl-full cursor-pointer ${
                  active === "Form"
                    ? "bg-[#059C9C] text-white"
                    : "text-[#3F3F3F]"
                }`}
              >
                Form
              </span>
              <span
                onClick={() => {
                  setActive("Sign");
                  setIsAddingInput(false); // Disable add input mode
                  setIsAddingSign(true); // Enable sign mode
                  setShowSignModal(true); // Show sign modal
                }}
                className={`px-8 py-4 rounded-tr-full rounded-br-full cursor-pointer ${
                  active === "Sign"
                    ? "bg-[#059C9C] text-white"
                    : "text-[#3F3F3F]"
                }`}
              >
                Sign
              </span>
            </div>

            <button
              onClick={handleUndo}
              className="cursor-pointer mx-auto border rounded-full py-3 text-lg my-8 px-8 text-white font-semibold bg-gradient-to-tl from-[#117EAE] to-[#059C9C]"
            >
              Undo
            </button>

            <button
              onClick={handleApplyChanges}
              className={`mx-auto md:mx-0 py-3 px-6 md:ml-6 rounded-full text-white text-lg font-semibold bg-gradient-to-tl from-[#117EAE] to-[#059C9C]`}
            >
              Apply Changes
            </button>
          </div>

          {/* Signature Upload Modal */}
          {showSignModal && (
            <div ref={modalRef}>
              <Sign
                isAddingSign={isAddingSign}
                setIsAddingSign={setIsAddingSign}
                onSignatureUpload={handleSignatureUpload}
                signatures={signatures}
                setSignatures={setSignatures}
                setShowSignModal={setShowSignModal}
              />
            </div>
          )}

          <div className="flex flex-col items-center mt-4 h-[750px] overflow-y-scroll overflow-x-hidden">
            <Document
              file={fileDataURL}
              onLoadSuccess={onDocumentLoadSuccess}
              onLoadStart={() => setLoading(true)}
            >
              {Array.from(new Array(numPages), (el, index) => (
                <div
                  key={`page_${index + 1}`}
                  onClick={(e) => handlePageClick(index + 1, e)}
                  className="relative"
                  style={{
                    cursor: isAddingInput
                      ? "text"
                      : isAddingSign
                      ? "crosshair"
                      : "auto",
                  }}
                >
                  <Page
                    pageNumber={index + 1}
                    className="mb-8"
                    renderMode="canvas"
                    width={
                      document.body.clientWidth > 768
                        ? 768
                        : document.body.clientWidth - 40
                    }
                  />
                  {/* Render input fields for the current page only */}
                  {inputFields
                    .filter((field) => field.pageNumber === index + 1)
                    .map((field, idx) => (
                      <Draggable
                        key={field.id}
                        defaultPosition={{ x: field.x, y: field.y }}
                        bounds="parent"
                        onStop={(e, data) => {
                          const updatedFields = [...inputFields];
                          updatedFields[idx] = {
                            ...updatedFields[idx],
                            x: data.x, // Update the x position with the new x coordinate
                            y: data.y, // Update the y position with the new y coordinate
                          };
                          setInputFields(updatedFields);
                          setHasChanges(true); // Mark changes when input field is moved
                        }}
                      >
                        <div
                          className="absolute"
                          style={{
                            top: `${field.y}px`,
                            left: `${field.x}px`,
                            zIndex: 20,
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          {/* Text formatting toolbar */}
                          {activeField === field.id && (
                            <div className="flex gap-2 mb-2 absolute -top-9 bg-[#66B1B4] text-white p-1 px-5 rounded-lg">
                              <button className="p-1 rounded">
                                <FaUndoAlt />
                              </button>
                              <button
                                className="p-1 rounded"
                                onClick={() => handleDeleteInput(field.id)}
                              >
                                <RiDeleteBin6Line />
                              </button>
                            </div>
                          )}

                          {/* Standard input field */}
                          <input
                            type="text"
                            placeholder="Type your text"
                            value={field.value}
                            onChange={(e) =>
                              handleInputChange(idx, e.target.value)
                            }
                            onClick={(e) => {
                              e.stopPropagation(); // Prevent click propagation
                              setActiveField(field.id); // Set active field to display toolbar
                            }}
                            style={{
                              zIndex: 20,
                            }}
                            className="border border-transparent hover:border-dashed hover:border-gray-200 outline-none bg-transparent"
                          />
                        </div>
                      </Draggable>
                    ))}
                  {/* Render signature images for the current page */}
                  {signatures
                    .filter((sig) => sig.pageNumber === index + 1) // Show only signatures for the current page
                    .map((sig, sigIdx) => (
                      <Draggable
                        key={sigIdx}
                        bounds="parent" // Restrict draggable to the parent container
                        onStop={(e, data) => {
                          const updatedSignatures = [...signatures];
                          updatedSignatures[sigIdx] = {
                            ...updatedSignatures[sigIdx],
                            x: data.x,
                            y: data.y,
                          };
                          setSignatures(updatedSignatures);
                          setHasChanges(true); // Mark changes when signature is moved
                        }}
                      >
                        <div
                          className="signature-container"
                          style={{
                            position: "absolute", // Ensure it's absolute so it moves freely
                            left: sig.x,
                            top: sig.y,
                            zIndex: 20, // Ensure it's on top of the page content
                          }}
                          onMouseEnter={() => setActiveSignature(sig.id)}
                          onMouseLeave={() => setActiveSignature(null)}
                        >
                          {/* Signature toolbar */}
                          {activeSignature === sig.id && (
                            <div className="flex gap-2 mb-2 absolute -top-6 bg-[#66B1B4] text-white p-1 px-5 rounded-lg">
                              <button className="p-1 rounded">
                                <FaUndoAlt />
                              </button>
                              <button
                                className="p-1 rounded"
                                onClick={() => handleDeleteSignature(sig.id)}
                              >
                                <RiDeleteBin6Line />
                              </button>
                            </div>
                          )}

                          {/* Resizable and Draggable Signature image */}
                          <ResizableBox
                            width={100}
                            height={100}
                            minWidth={50}
                            minHeight={50}
                            lockAspectRatio={true}
                            resizeHandles={["se"]}
                            onResizeStop={(e, direction, ref, d) => {
                              const updatedSignatures = [...signatures];
                              updatedSignatures[sigIdx] = {
                                ...updatedSignatures[sigIdx],
                                width: ref.offsetWidth,
                                height: ref.offsetHeight,
                              };
                              setSignatures(updatedSignatures);
                              setHasChanges(true);
                            }}
                          >
                            <img
                              src={sig.src}
                              alt="Signature"
                              className="w-full h-full object-contain border border-transparent hover:border-dashed hover:border-blue-200 bg-transparent"
                            />
                          </ResizableBox>
                        </div>
                      </Draggable>
                    ))}
                </div>
              ))}
            </Document>
          </div>
        </div>
      )}
    </div>
  );
};

export default FillAndSign;
