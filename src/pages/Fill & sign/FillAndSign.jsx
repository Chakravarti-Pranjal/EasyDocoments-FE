import React, { useState } from "react";
import ValidatedFileInput from "../ValidateFileInput";
import Loader from "../../components/Loader";
import BreadCrumNavigation from "../../components/BreadCrumNavigation";
import { Document, Page } from "react-pdf";
import Draggable from "react-draggable";
import { RiDeleteBin6Line } from "react-icons/ri";
import { FaUndoAlt } from "react-icons/fa";
import { PDFDocument } from "pdf-lib"; // Import the PDF-lib library

const FillAndSign = () => {
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [loading, setLoading] = useState(false);
  const [numPages, setNumPages] = useState(null);
  const [active, setActive] = useState("Form");
  const [inputFields, setInputFields] = useState([]); // Store input field positions
  const [isAddingInput, setIsAddingInput] = useState(false); // Track if we are in add input mode
  const [activeField, setActiveField] = useState(null); // Track active input field for toolbar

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

  // Handle click on the PDF page
  const handlePageClick = (pageNumber, e) => {
    if (isAddingInput && activeField === null) {
      // Get click position relative to the page container
      const pageRect = e.target.getBoundingClientRect();
      const x = e.clientX - pageRect.left;
      const y = e.clientY - pageRect.top;

      // Add a new input field at the clicked position for the specific page
      setInputFields([
        ...inputFields,
        { x, y, value: "", pageNumber, id: Date.now() },
      ]);
    } else {
      // Clear active field when clicking outside the input field
      setActiveField(null);
    }
  };

  // Handle changes inside the input field
  const handleInputChange = (idx, content) => {
    const updatedFields = [...inputFields];
    updatedFields[idx].value = content;
    setInputFields(updatedFields);
  };

  // Remove input field
  const handleDeleteInput = (id) => {
    const updatedFields = inputFields.filter((field) => field.id !== id);
    setInputFields(updatedFields);
    setActiveField(null);
  };

  // Handle copy of input field
  const handleCopyInput = (field) => {
    const copiedField = { ...field, id: Date.now() }; // Create a new field with a new id
    setInputFields([...inputFields, copiedField]);
  };

  // Apply changes to the PDF
  const handleApplyChanges = async () => {
    if (!file) return;

    // Load the selected PDF into pdf-lib
    const existingPdfBytes = await fetch(fileDataURL).then((res) =>
      res.arrayBuffer()
    );
    const pdfDoc = await PDFDocument.load(existingPdfBytes);

    // Add the text from the input fields to the PDF
    const pages = pdfDoc.getPages();
    inputFields.forEach((field) => {
      const page = pages[field.pageNumber - 1];
      page.drawText(field.value, {
        x: field.x,
        y: page.getHeight() - field.y - 20, // Adjust Y to match the PDF's coordinate system
        size: 12,
        color: rgb(0, 0, 0), // black color
      });
    });

    // Save the updated PDF
    const pdfBytes = await pdfDoc.save();

    // Create a download link
    const blob = new Blob([pdfBytes], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "updated_form.pdf";
    link.click();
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
        <div className="mt-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="mx-auto border rounded-full py-3 text-lg my-8 font-semibold">
              <span
                onClick={() => {
                  setActive("Form");
                  setIsAddingInput(true); // Enable add input mode
                  setActiveField(null); // Reset active field
                }}
                className={`px-8 border-r py-4 rounded-tl-full rounded-bl-full cursor-pointer ${
                  active === "Form" ? "bg-[#66B1B4] text-white" : "bg-white"
                }`}
              >
                Form
              </span>
              <span
                onClick={() => {
                  setActive("Sign");
                  setIsAddingInput(false); // Disable add input mode
                }}
                className={`px-8 py-4 rounded-tr-full rounded-br-full cursor-pointer ${
                  active === "Sign" ? "bg-[#66B1B4] text-white" : "bg-white"
                }`}
              >
                Sign
              </span>
            </div>
            <div className="font-semibold cursor-pointer">Undo</div>
            <button
              onClick={handleApplyChanges}
              className="mx-auto border rounded-full py-3 text-lg my-8 px-8 cursor-pointer text-white font-semibold bg-gradient-to-tl from-[#117EAE] to-[#059C9C]"
            >
              Apply Changes
            </button>
          </div>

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
                  style={{ cursor: isAddingInput ? "crosshair" : "auto" }}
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
                      >
                        <div
                          className="absolute"
                          style={{
                            top: `${field.y}px`,
                            left: `${field.x}px`,
                            zIndex: 20,
                          }}
                          onClick={(e) => e.stopPropagation()} // Prevent click outside behavior
                        >
                          {/* Text formatting toolbar */}
                          {activeField === field.id && (
                            <div className="flex gap-2 mb-2 absolute -top-11 bg-[#66B1B4] text-white p-1 rounded-xl">
                              <button
                                className="p-1 rounded"
                                onClick={() => handleCopyInput(field)}
                              >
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
                              width: "150px",
                              zIndex: 20,
                            }}
                            className="border border-white p-1 hover:border-dashed hover:border-gray-200 outline-none"
                          />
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
