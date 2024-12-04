import React, { useEffect, useState } from "react";
import { Document, Page } from "react-pdf";
import toastr from "toastr";
import { PDFDocument, degrees } from "pdf-lib";
import download from "downloadjs";
import "toastr/build/toastr.min.css";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import UploadFile from "../components/UploadFile";
import { analytics, logEvent } from "../Firebase";
import BreadCrumNavigation from "../components/BreadCrumNavigation";

const RotatePDF = () => {
  const [file, setfile] = useState([]);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [rotationAngles, setRotationAngles] = useState([]);
  const [isModified, setIsModified] = useState(false);
  const [hoveredPageIndex, setHoveredPageIndex] = useState(null);
  const [preview, setPreview] = useState(null);
  const [showApply, setShowApply] = useState(false);
  const [angle, setAngle] = useState([]);

  useEffect(() => {
    // Ensure the angle state only updates if rotationAngles contain non-zero values
    if (rotationAngles.some((angle) => angle !== 0)) {
      setAngle(rotationAngles);
    }
  }, [rotationAngles]);

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "Rotate.web"); // Correct usage of logEvent
    window.scrollTo(0, 0);
  }, []);

  const handleFileSelected = (files) => {
    if (files.length > 1) {
      toastr.error("You can select only one PDF for rotation.", "Error");
      return;
    }

    const newFile = files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      setfile([{ file: newFile, name: newFile.name, url: e.target.result }]);
      setFileDataURL(e.target.result);
      setIsModified(false);
    };
    reader.readAsDataURL(newFile);
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setRotationAngles(new Array(numPages).fill(0));
  };

  const rotatePageClockwise = (pageIndex) => {
    setRotationAngles((prevAngles) => {
      const newAngles = [...prevAngles];
      newAngles[pageIndex] = (newAngles[pageIndex] + 90) % 360;
      return newAngles;
    });

    setShowApply(true);
  };

  const rotatePageCounterClockwise = (pageIndex) => {
    setRotationAngles((prevAngles) => {
      const newAngles = [...prevAngles];
      newAngles[pageIndex] = (newAngles[pageIndex] - 90 + 360) % 360;
      return newAngles;
    });
    setShowApply(true);
  };

  const rotateAllClockwise = () => {
    setRotationAngles((prevAngles) =>
      prevAngles.map((angle) => (angle + 90) % 360)
    );
    setShowApply(true);
  };

  const rotateAllCounterClockwise = () => {
    setRotationAngles((prevAngles) =>
      prevAngles.map((angle) => (angle - 90 + 360) % 360)
    );
    setShowApply(true);
  };

  const handleDownload = async () => {
    if (!file.length) {
      toastr.error("Please select a file first.", "Error");
      return;
    }

    try {
      // Load the selected file using arrayBuffer
      const pdfDoc = await PDFDocument.load(await file[0].file.arrayBuffer());
      const pages = pdfDoc.getPages();

      // Apply rotation to each page
      pages.forEach((page, index) => {
        const rotationAngle = angle[index];
        if (rotationAngle !== 0) {
          page.setRotation(degrees(rotationAngle));
        }
      });

      // Save the modified PDF and trigger download
      const pdfBytes = await pdfDoc.save();
      download(pdfBytes, "easyDocument_rotated.pdf", "application/pdf");
      toastr.success("File downloaded successfully.", "Success");
    } catch (error) {
      toastr.error("Failed to download PDF.", "Error");
    }
  };

  const handlePreview = async () => {
    if (!file.length) {
      toastr.error("Please select a file for preview.", "Error");
      return;
    }

    try {
      // Load the selected file using arrayBuffer
      const pdfDoc = await PDFDocument.load(await file[0].file.arrayBuffer());
      const pages = pdfDoc.getPages();

      // Apply rotation to each page
      pages.forEach((page, index) => {
        const rotationAngle = rotationAngles[index];
        if (rotationAngle == 0) {
          page.setRotation(degrees(angle[index]));
        } else {
          page.setRotation(degrees(rotationAngle));
        }
      });

      // Save the rotated PDF to a Blob
      const pdfBytes = await pdfDoc.save();
      const previewBlob = new Blob([pdfBytes], { type: "application/pdf" });

      // Set the preview URL to display the modified file
      setPreview(URL.createObjectURL(previewBlob));

      toastr.success("Preview generated successfully.", "Success");
    } catch (error) {
      toastr.error("Failed to generate preview.", "Error");
    }
  };
  console.log(rotationAngles);
  console.log(angle);
  return (
    <div className="flex flex-col items-center pb-14 bg-[#EFEFEF] w-full min-h-[600px] relative pt-12">
      <BreadCrumNavigation tool="Rotate Pdf" top={2} route="/rotate" />
      {file.length < 1 ? (
        <div className="w-full py-10 ">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-4xl md:text-5xl font-bold text-[#3F3F3F]">
              Rotate your PDF for free
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mx-5 mt-5">
              Rotate your PDFs for free, quickly and effortlessly with our PDF
              rotation tool. Adjust the <br className="md:block hidden" />{" "}
              orientation of your PDF pages and download the modified document
              instantly.
            </p>
          </div>
          <UploadFile onFilesSelected={handleFileSelected} />
        </div>
      ) : (
        <div className="w-full flex flex-col items-center justify-center">
          {fileDataURL && isModified && preview ? (
            <>
              <button
                onClick={() => setPreview(false)}
                className=" my-10 bg-red-300 hover:bg-red-400 text-white font-semibold py-[.9rem] px-[3rem] rounded-full"
              >
                Close Preview
              </button>
              <div className=" h-[700px] overflow-y-scroll flex flex-col items-center mt-4">
                {/* PDF Preview Section: Render all pages of the merged PDF */}
                <Document file={preview} onLoadSuccess={onDocumentLoadSuccess}>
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
          ) : fileDataURL && isModified ? (
            <>
              <div
                className={`flex flex-col items-center justify-center sm:mb-3 ${
                  !preview ? "min-h-[450px]" : ""
                }`}
              >
                <p className="text-green-600 font-medium mb-6 mt-10">
                  Congratulations! Your pdf rotated.
                </p>
                <button
                  onClick={handleDownload}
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
            <>
              {!showApply ? (
                <button className="bg-[#44B7BC] hover:bg-[#30aab1] cursor-not-allowed opacity-50 text-white font-semibold py-4 px-16 rounded-full mt-6 shadow-md transition duration-300">
                  Apply
                </button>
              ) : (
                <button
                  onClick={() => setIsModified(true)}
                  className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-16 rounded-full mt-6 shadow-md transition duration-300"
                >
                  Apply
                </button>
              )}
              <div className="flex justify-center mb-10 mt-5">
                <button
                  onClick={rotateAllCounterClockwise}
                  className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-10 mx-2 rounded-full"
                >
                  Rotate Left
                </button>
                <button
                  onClick={rotateAllClockwise}
                  className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-10 mx-2 rounded-full"
                >
                  Rotate Right
                </button>
              </div>
              {isModified && (
                <button className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-4 px-10 mx-2 rounded-full">
                  Apply
                </button>
              )}
              <div className="w-full flex flex-col items-center text-center sm:mb-[35px]  justify-center ">
                <div className=" flex flex-wrap justify-center mb-4 mt-7 mx-auto lg:mx-[5vw] 2xl:mx-[9vw]">
                  {fileDataURL && (
                    <Document
                      file={fileDataURL}
                      onLoadSuccess={onDocumentLoadSuccess}
                      className="object-scale-down"
                    >
                      {Array.from(new Array(numPages), (el, index) => (
                        <div
                          key={`page_${index + 1}`}
                          className="relative m-2 py-10 border-2 items-center  bg-white inline-block  place-items-center z-20 rounded w-[22.9rem] hover:bg-[#b9e2e43f] "
                          onMouseEnter={() => setHoveredPageIndex(index)}
                          onMouseLeave={() => setHoveredPageIndex(null)}
                        >
                          <div
                            className="flex justify-center object-scale-down"
                            style={{
                              transform: `rotate(${rotationAngles[index]}deg)`,
                            }}
                          >
                            <Page pageNumber={index + 1} width={250} />
                          </div>
                          {hoveredPageIndex === index && (
                            <div className="absolute top-1 right-2 flex transition-opacity opacity-100">
                              <button
                                onClick={() =>
                                  rotatePageCounterClockwise(index)
                                }
                                className="bg-[#44B7BC] text-white font-semibold py-1 px-2 rounded-l-full hover:text-black"
                                title="Left rotate"
                              >
                                &#x21ba; {/* Counter-clockwise rotation icon */}
                              </button>
                              <button
                                onClick={() => rotatePageClockwise(index)}
                                className="bg-[#44B7BC] text-white font-semibold py-1 px-2 rounded-r-full hover:text-black"
                                title="Right rotate"
                              >
                                &#x21bb; {/* Clockwise rotation icon */}
                              </button>
                            </div>
                          )}
                        </div>
                      ))}
                    </Document>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default RotatePDF;
