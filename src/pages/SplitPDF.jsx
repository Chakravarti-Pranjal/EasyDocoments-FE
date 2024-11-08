import UploadFile from "../components/UploadFile";
import { useState, useEffect } from "react";
import { pdfjs, Document, Page } from "react-pdf";
import JSZip from "jszip";
import { PDFDocument } from "pdf-lib";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { useLocation } from "react-router-dom";
import { analytics, logEvent } from "../Firebase";
import Loader from "../components/Loader";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

toastr.options = {
  closeButton: true,
  progressBar: true,
  timeOut: "3000",
  extendedTimeOut: "1000",
  preventDuplicates: true,
  newestOnTop: true,
};

export const SplitPDF = () => {
  const [selectedFiles, setSelectedFile] = useState([]);
  const { state } = useLocation();
  const [numPages, setNumPages] = useState(null);
  const [file, setFile] = useState(state?.file || null);
  const [ranges, setRanges] = useState([{ from: "1", to: "3" }]);
  const [zipUrl, setZipUrl] = useState("");
  const [error, setError] = useState({ custom: "", fixed: "" });
  const [pdfSplit, setPdfSplit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fileDataUrl, setFileDataURL] = useState(null);
  const [active, setActive] = useState("split");
  const [subActive, setSubActive] = useState("custom");
  // const [showPreview, setShowPreview] = useState();
  const [userInput, setUserInput] = useState(1);
  const [loading, setLoading] = useState(false);
  const [disableApply, setDisableApply] = useState(false);

  useEffect(() => {
    logEvent(analytics, "Split Pdf.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
    window.scrollTo(0, 0);
  }, []);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setIsLoading(false);

    if (numPages === 1) {
      toastr.error(
        "Single-page PDFs are not allowed. Please upload a multi-page PDF."
      );
      setSelectedFile([]);
      // setDisableApply(true);
      setFile(null);
    } else {
      setError({ custom: "", fixed: "" });
    }
  };

  const handleRangeChange = (index, field, value) => {
    if (pdfSplit) return;

    const newRanges = [...ranges];
    newRanges[index][field] = value;

    // checking the negative value
    if (value < 0) {
      setError((prev) => ({
        ...prev,
        custom: `Invalid value for Range ${
          index + 1
        }: Page value must be positive.`,
      }));
      setError((prev) => ({ ...prev, custom: "" }));
    }
    setRanges(newRanges);
    validateRanges(newRanges);
  };

  const validateRanges = (ranges) => {
    let isValid = true; // checking the overall validity of custom ranges

    for (let i = 0; i < ranges.length; i++) {
      const fromValue = parseInt(ranges[i].from);
      const toValue = parseInt(ranges[i].to);

      if (i === 0 && fromValue === 1 && toValue === numPages) {
        setError((prev) => ({
          ...prev,
          custom: "Invalid range, as you can't split the whole pdf at a time",
        }));
        isValid = false;
        break;
      }
      if (!fromValue || !toValue) {
        setError((prev) => ({
          ...prev,
          custom: `Invalid range for Range ${
            i + 1
          }: Both "from" and "to" values must be provided.`,
        }));
        isValid = false;
        break;
      }

      if (isNaN(fromValue) || isNaN(toValue)) {
        setError((prev) => ({
          ...prev,
          custom: `Invalid range for Range ${
            i + 1
          }: Both values must be numbers.`,
        }));
        isValid = false;
        break;
      }
      if (fromValue < 1 || toValue < 1) {
        setError((prev) => ({
          ...prev,
          custom: `Invalid range for Range ${
            i + 1
          }: Page values must be greater than 0.`,
        }));
        isValid = false;
        break;
      }

      if (fromValue < 0 || toValue < 0) {
        setError((prev) => ({
          ...prev,
          custom: `Invalid range for Range ${
            i + 1
          }: Page value must be Positive`,
        }));
        isValid = false;
        break;
      }
      if (fromValue > toValue) {
        setError((prev) => ({
          ...prev,
          custom: `Invalid range for Range ${
            i + 1
          }: "From" value must be less than or equal to "To" value.`,
        }));
        isValid = false;
        break;
      }

      if (toValue > numPages) {
        setError((prev) => ({
          ...prev,
          custom: `Invalid range for Range ${
            i + 1
          }: "To" value must be less than or equal to the number of pages.`,
        }));
        isValid = false;
        break;
      }

      // Additional range validation
      if (i > 0 && fromValue <= ranges[i - 1].to) {
        setError((prev) => ({
          ...prev,
          custom: `Invalid range for Range ${
            i + 1
          }: Start page must be after the previous range.`,
        }));
        isValid = false;
        break;
      }
    }

    if (isValid) {
      setError((prev) => ({ ...prev, custom: "" }));
      // setDisableApply(false);
    } 
    // else {
    //   setDisableApply(true);
    // }

    return isValid;
  };

  const addRange = () => {
    if (pdfSplit) return;

    setRanges([...ranges, { from: "", to: "" }]);
  };


  // Split Custom PDF file
  const splitCustom = () => {
    if (!validateRanges(ranges)) return;
    setPdfSplit(true);
    setLoading(true); // Starting the loader
    
    if (disableApply) {
      console.log("Disable Apply status:", disableApply);
      setDisableApply(false);
      return;
    }
  
    try {
      setIsLoading(true);
  
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const existingPdfBytes = new Uint8Array(reader.result);
          const pdfDoc = await PDFDocument.load(existingPdfBytes, {
            ignoreEncryption: true,
          });
  
          const zip = new JSZip();
          const pageTracker = new Array(numPages).fill(false);
  
          if (subActive === "custom") {
            for (const [index, range] of ranges.entries()) {
              const fromValue = parseInt(range.from);
              const toValue = parseInt(range.to);
              const newPdfDoc = await PDFDocument.create();
  
              for (let i = fromValue - 1; i < toValue; i++) {
                const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [i]);
                newPdfDoc.addPage(copiedPage);
                pageTracker[i] = true;
              }
  
              const pdfBytes = await newPdfDoc.save();
              zip.file(`split_${index + 1}.pdf`, pdfBytes);
            }
  
            // Handle non-mentioned pages
            const nonMentionedPages = pageTracker
              .map((included, index) => (!included ? index + 1 : null))
              .filter((page) => page !== null);
  
            if (nonMentionedPages.length > 0) {
              const newPdfDoc = await PDFDocument.create();
              for (const pageIndex of nonMentionedPages) {
                const [copiedPage] = await newPdfDoc.copyPages(pdfDoc, [
                  pageIndex - 1,
                ]);
                newPdfDoc.addPage(copiedPage);
              }
  
              const pdfBytes = await newPdfDoc.save();
              zip.file("non_mentioned_pages.pdf", pdfBytes);
            }
          }
  
          // Generate the ZIP file and create a URL for download
          const zipBlob = await zip.generateAsync({ type: "blob" });
          const zipUrl = URL.createObjectURL(zipBlob);
  
          // Use this URL for download in the UI
          setZipUrl(zipUrl);
        } catch (e) {
          toastr.error(
            "Failed to process the PDF. It might be protected.",
            "Error"
          );
        } finally {
          setLoading(false);
        }
      };
  
      reader.readAsArrayBuffer(file); // Assuming file is the input PDF file
    } catch (e) {
      setLoading(false);
      toastr.error("An unexpected error occurred.", "Error");
    }
  };


  const splitExtract = () => {
    // if (validateRanges(ranges)) return;
    setPdfSplit(true);
    
    if(error.fixed){
      console.log(error);
      
      return; 
    }
    // if (disableApply) {
    //   console.log("Disable Apply status:", disableApply);
    //   setDisableApply(false);
    //   return;
    // }
  
    try {
      setIsLoading(true);
      setLoading(true)
  
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const existingPdfBytes = new Uint8Array(reader.result);
          const pdfDoc = await PDFDocument.load(existingPdfBytes, {
            ignoreEncryption: true,
          });
  
          const zip = new JSZip();
          const pageTracker = new Array(numPages).fill(false);
  
          if (active === "extract") {
            // Extract each page as a single PDF
            for (let i = 0; i < numPages; i++) {
              const newPdfDoc = await PDFDocument.create();
              const [page] = await newPdfDoc.copyPages(pdfDoc, [i]);

              // Ensure the page is properly added
              if (page) {
                newPdfDoc.addPage(page);

                const newPdfBytes = await newPdfDoc.save();
                zip.file(`page_${i + 1}.pdf`, newPdfBytes);
              }
            }
          }
  
          // Generate the ZIP file and create a URL for download
          const zipBlob = await zip.generateAsync({ type: "blob" });
          const zipUrl = URL.createObjectURL(zipBlob);
  
          // Use this URL for download in the UI
          setZipUrl(zipUrl);
        } catch (e) {
          toastr.error(
            "Failed to process the PDF. It might be protected.",
            "Error"
          );
        } finally {
          setLoading(false);
        }
      };
  
      reader.readAsArrayBuffer(file); // Assuming file is the input PDF file
    } catch (e) {
      setLoading(false);
      toastr.error("An unexpected error occurred.", "Error");
    }
  };
  

  // Split Fixed PDF file

  const splitFixed = () => {
    // if (!validateRanges(ranges)) return;
    // setPdfSplit(true);
    
    if(error.fixed){
      console.log(error);
      return; 
    }
    // if (disableApply) {
    //   console.log("Disable Apply status:", disableApply);
    //   setDisableApply(false);
    //   return;
    // }
  
    try {
      setIsLoading(true);
      setLoading(true)
  
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const existingPdfBytes = new Uint8Array(reader.result);
          const pdfDoc = await PDFDocument.load(existingPdfBytes, {
            ignoreEncryption: true,
          });
  
          const zip = new JSZip();
          const pageTracker = new Array(numPages).fill(false);
  
          if (subActive === "fixed") {
            const pagesPerPdf = Number(userInput);
            if (pagesPerPdf < 0) {
              setError((prev) => ({
                ...prev,
                fixed: `Invalid range for Range ${pagesPerPdf}: Page value must be Positive`,
              }));
              setLoading(false);
              return;
            }
            const totalPages = numPages;
            const numPdfs = Math.ceil(totalPages / pagesPerPdf);

            for (let i = 0; i < numPdfs; i++) {
              const newPdfDoc = await PDFDocument.create();
              const start = i * pagesPerPdf; // Starting index for the current PDF
              const end = Math.min(start + pagesPerPdf, totalPages); // Ending index (exclusive)

              for (let j = start; j < end; j++) {
                const [page] = await newPdfDoc.copyPages(pdfDoc, [j]);
                if (page) {
                  newPdfDoc.addPage(page);
                }
              }

              const newPdfBytes = await newPdfDoc.save();
              zip.file(`part_${i + 1}.pdf`, newPdfBytes); // Save the split PDF with a sequential name
            }
          }
  
          // Generate the ZIP file and create a URL for download
          const zipBlob = await zip.generateAsync({ type: "blob" });
          const zipUrl = URL.createObjectURL(zipBlob);
  
          // Use this URL for download in the UI
          setZipUrl(zipUrl);
        } catch (e) {
          toastr.error(
            "Failed to process the PDF. It might be protected.",
            "Error"
          );
        } finally {
          setLoading(false);
        }
      };
  
      reader.readAsArrayBuffer(file); // Assuming file is the input PDF file
    } catch (e) {
      setLoading(false);
      toastr.error("An unexpected error occurred.", "Error");
    }
  };

  const handleFileSelected = (selectedFile) => {
    if (selectedFile.length > 1) {
      toastr.error("Please select only one file");
    } else {
      // console.log(selectedFile);
      if (selectedFile[0] && selectedFile[0].type === "application/pdf") {
        const reader = new FileReader();
        reader.readAsDataURL(selectedFile[0]); // Read file as data URL for preview
        reader.onload = (e) => {
          setFile(selectedFile[0]); // Store the selected file
          setFileDataURL(e.target.result); // Set the base64 data URL for preview
          setSelectedFile(selectedFile); // Keep track of the selected file
        };
      } else {
        setError("Please select a valid PDF file.");
        toastr.error("Invalid file type. Please select a PDF.", "Error");
      }
    }
  };

  const handleFixedInput = (e) => {
    const value =
      e.target.value === "" ? "" : Math.max(Number(e.target.value), 0);
    setUserInput(value);

    if (value === "") {
      setError((prev) => ({ ...prev, fixed: "Page value can't be empty" }));
      // setDisableApply(true);
      return;
    }
    if (value <= 0) {
      setError((prev) => ({
        ...prev,
        fixed: "Page value must be greater than 0",
      }));
      // setDisableApply(true);
      return;
    }
    if (value >= numPages) {
      setError((prev) => ({
        ...prev,
        fixed: "Page value must be less than the total number of pages.",
      }));
      // setDisableApply(true);
      return;
    }
    if (value > numPages - 1) {
      setError((prev) => ({
        ...prev,
        fixed: "Page value must be less than PDF pages",
      }));
      // setDisableApply(true);
      return;
    }

    // No errors, clear error message and enable Apply button
    setError((prev) => ({ ...prev, fixed: "" }));
    // setDisableApply(false);
  };

  return (
    <>
      {selectedFiles.length < 1 ? (
        <div className="w-full bg-[#EFEFEF] py-10">
          <div className="w-full py-10">
            <div className="mx-auto text-center mb-10">
              <h2 className="text-5xl font-bold text-[#3F3F3F]">
                Split your PDF for free
              </h2>
              <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mt-5 mx-5">
                Split your PDFs for free, on the fly with our PDF Split tool.
                Combine multiple PDFs <br className="md:block hidden" /> into
                one seamless document and download instantly
              </p>
            </div>
            <UploadFile
              onFilesSelected={handleFileSelected}
              useIcon={false}
              tool="/split"
            />
          </div>
        </div>
      ) : (
        // Download and preview option after split file
        <div className="py-10 px-4 mb-30 font-[inter] w-full bg-[#f5f5f5] flex justify-center">
          {zipUrl ? (
            <div className="flex flex-col h-[450px] mt-10">
              <p className="text-green-600 font-medium mb-6">
                {active === "split"
                  ? "Congratulations! Your pdf split."
                  : "Congratulations! Your pdf extracted."}
              </p>
              <a
                href={zipUrl}
                className="bg-[#44B7BC] hover:bg-[#30aab1] text-white text-center font-semibold py-4 px-16 rounded-full mt-4 shadow-md transition duration-300"
                download="easyDocument_split.zip"
              >
                Download
              </a>
              {/* <button
                onClick={handlePreview}
                className="bg-[#059C9C30] hover:bg-[#30aab1] border-2 border-[#117fae1e] text-white font-semibold py-4 px-[4.5rem] mt-5 rounded-full shadow-md transition duration-300"
              >
                Preview
              </button> */}
            </div>
          ) : (
            <>
              {loading ? (
                <div className="flex justify-center items-center">
                  <Loader />
                </div>
              ) : (
                // Split and Extract Options
                <div className="flex flex-col">
                  <div className="flex items-center justify-center mb-8">
                    <div className="mx-auto  border rounded-full py-3 text-lg">
                      <span
                        onClick={() => setActive("split")}
                        className={`px-10 border-r py-4 rounded-tl-full rounded-bl-full cursor-pointer ${
                          active === "split"
                            ? "bg-[#66B1B4] text-white "
                            : "bg-white"
                        }`}
                      >
                        Split
                      </span>
                      <span
                        onClick={() => setActive("extract")}
                        className={`px-8 py-4  rounded-tr-full rounded-br-full cursor-pointer ${
                          active === "extract"
                            ? "bg-[#66B1B4] text-white "
                            : "bg-white"
                        }`}
                      >
                        Extract
                      </span>
                    </div>
                  </div>
                  {/* Split section render with custom and fixed functionality */}
                  {active === "split" && (
                    <>
                      <div className="flex items-center justify-center mb-8">
                        <div className="mx-auto  border-2 border-gray-400 rounded-full py-3 text-lg">
                          <span
                            onClick={() => setSubActive("custom")}
                            className={`px-6 border-r border-gray-500 py-4 rounded-tl-full rounded-bl-full cursor-pointer ${
                              subActive === "custom"
                                ? "text-[#42b7bb] "
                                : "bg-white"
                            }`}
                          >
                            Custom
                          </span>
                          <span
                            onClick={() => setSubActive("fixed")}
                            className={`px-8 py-4  rounded-tr-full rounded-br-full cursor-pointer ${
                              subActive === "fixed"
                                ? "text-[#42b7bb]  "
                                : "bg-white"
                            }`}
                          >
                            Fixed
                          </span>
                        </div>
                      </div>

                      {/* Split PDF Options Section */}
                      {subActive === "custom" && (
                        <div className="p-4 font-Poppins flex flex-col items-center justify-center">
                          {ranges.map((range, index) => (
                            <div
                              key={index}
                              className="mb-4 flex flex-col md:flex-row gap-4 items-center"
                            >
                              <div className="flex justify-center items-center gap-1">
                                <p className="block font-Poppins">
                                  {" "}
                                  Select Range {index + 1}
                                </p>
                              </div>
                              <div className="flex items-center border-2 border-[#117EAE] rounded-xl p-2 w-[230px] sm:w-fit ">
                                <span className="ml-2">From Page</span>
                                <hr className="rotate-90 border-[1px] border-[#117EAE] w-[60px]" />
                                <input
                                  type="number"
                                  value={range.from}
                                  onChange={(e) =>
                                    handleRangeChange(
                                      index,
                                      "from",
                                      e.target.value
                                    )
                                  }
                                  className="border-none p-2 w-16 text-center bg-[#F5F5F5] focus:outline-none"
                                  min="1"
                                  max={numPages - 1}
                                  required
                                  disabled={pdfSplit} // Disable input if PDF is split
                                />
                              </div>

                              <div className="flex items-center border-2 border-[#117EAE] rounded-xl p-2 w-[230px] sm:w-fit ">
                                <span className="ml-2">to</span>
                                <hr className="rotate-90 border-[1px] border-[#117EAE] w-[60px]" />
                                <input
                                  type="number"
                                  value={range.to}
                                  onChange={(e) =>
                                    handleRangeChange(
                                      index,
                                      "to",
                                      e.target.value
                                    )
                                  }
                                  className="border-none p-2 w-16 text-center bg-[#F5F5F5] focus:outline-none "
                                  min="2"
                                  max={numPages}
                                  required
                                  disabled={pdfSplit} // Disable input if PDF is split
                                />
                              </div>
                              <div className="flex gap-2 justify-center items-center py-4 px-6 rounded-xl border-2 border-[#117EAE] text-[#117EAE] w-[230px] sm:w-fit">
                                <button
                                  onClick={addRange}
                                  className="font-semibold"
                                  disabled={pdfSplit} // Disable button if PDF is split
                                >
                                  Add Range
                                </button>
                              </div>
                              <div
                              onClick={splitCustom}
                                className={`flex gap-2 justify-center items-center py-4 px-6 rounded-xl border-2 border-[#117EAE]  bg-[#44b6bc3d] w-[230px] sm:w-fit ${
                                  error.custom
                                    ? "cursor-not-allowed"
                                    : "cursor-pointer"
                                } `}
                              >
                                <button
                                  className={`"font-semibold w-full h-full inline-block" ${
                                    error.custom
                                      ? " cursor-not-allowed"
                                      : "cursor-pointer"
                                  }`}
                                  // disabled={disableApply} // Disable button if PDF is split
                                >
                                  Apply
                                </button>
                              </div>
                            </div>
                          ))}

                          <div className="h-10 ">
                            {error.custom && (
                              <div className="text-red-600 font-semibold mt-4  ">
                                {error.custom}
                              </div>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Split PDF fixed range select Section */}
                      {subActive === "fixed" && (
                        <div className="p-4 font-Poppins flex flex-col items-center justify-center">
                          <div className="mb-4 flex flex-col md:flex-row gap-4 items-center">
                            <div className="flex items-center border-2 border-[#117EAE] rounded-xl p-2 w-[230px] sm:w-fit ">
                              <span className="ml-2">Page Range</span>
                              <hr className="rotate-90 border-[1px] border-[#117EAE] w-[60px]" />
                              <input
                                type="number"
                                value={userInput}
                                onChange={handleFixedInput}
                                className="border-none p-2 w-16 text-center bg-[#F5F5F5] outline-none "
                                min={1}
                                max={numPages}
                                required
                                // disabled={splitPDF}
                              />
                            </div>

                            <div
                              // disabled={disableApply} // Disable button if PDF is split
                              onClick={splitFixed}
                              className={`flex gap-2 justify-center items-center py-4 px-6 rounded-xl border-2 border-[#117EAE]  bg-[#44b6bc3d] w-[230px] sm:w-fit ${
                                error.fixed
                                  ? "cursor-not-allowed"
                                  : "cursor-pointer"
                              } `}
                            >
                              <button
                                className={`font-semibold outline-none w-full h-full inline-block ${
                                  error.fixed
                                    ? "cursor-not-allowed"
                                    : "cursor-pointer"
                                } `}
                              >
                                Apply
                              </button>
                            </div>
                          </div>

                          <div className="h-10 ">
                            {error.fixed && (
                              <div className="text-red-600 font-semibold mt-4  ">
                                {error.fixed}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  )}

                  {/* Extract PDF section */}
                  {active === "extract" && (
                    <>
                      <div className="p-4 mb-4">
                        <div className="mx-auto flex items-center justify-center gap-5">
                          <span className="border border-[#117EAE] p-5 text-[#676767] rounded-lg pl-8 pr-24 text-sm">
                            No need to manually split—each page is saved as a
                            separate PDF.
                          </span>
                          <div onClick={splitExtract} className="flex gap-2 justify-center items-center py-4 px-6 rounded-xl border-2 border-[#117EAE]  cursor-pointer bg-[#44b6bc3d] w-[230px] sm:w-fit">
                            <button
                            
                              className="font-semibold"
                              disabled={pdfSplit} // Disable button if PDF is split
                            >
                              Apply
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {/* PDF Preview Section */}
                  <div className="p-4 flex justify-center">
                    <Document
                      file={fileDataUrl} // Use base64 string for preview
                      onLoadSuccess={onDocumentLoadSuccess}
                      className="text-center"
                    >
                      {numPages > 1 &&
                        Array.from(new Array(numPages), (el, index) => (
                          <div
                            key={`page_${index + 1}`}
                            className="rounded-sm bg-white border-2 border-white p-2 inline-block justify-center items-center shadow"
                            style={{
                              width: "200px",
                              height: "300px",
                              margin: "10px",
                            }}
                          >
                            <Page pageNumber={index + 1} width={180} />
                          </div>
                        ))}
                    </Document>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}
    </>
  );
};
