import React, { useState } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import toastr from "toastr";
import "toastr/build/toastr.min.css";
import { useNavigate } from "react-router-dom";
import Loader from "../components/Loader";
import ValidatedFileInput from "./ValidateFileInput";

pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

function PdfToHtml() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [file, setFile] = useState(null);
  const [fileDataURL, setFileDataURL] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageImages, setPageImages] = useState({});
  const navigate = useNavigate();

  window.scroll(0, 0);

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

  // Function to handle PDF to HTML conversion
  const handleConvert = async () => {
    if (!file) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError(null);

    if (file.type === "application/pdf") {
      try {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;

        let html = "";
        let imagesByPage = {};

        // Iterate through each page in the PDF
        for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
          const page = await pdf.getPage(pageNum);
          console.log(page);

          const textContent = await page.getTextContent();
          console.log(textContent);
          const textItems = textContent.items
            .map((item, index) => {
              return `<span key="${index}" style="position: absolute; left: ${item.transform[4]}px; top: ${item.transform[5]}px; font-size: ${item.height}px; font-family: ${item.fontName}; z-index: 10;">${item.str}</span>`;
            })
            .join("");

          console.log(textItems);

          // Add text to the HTML
          html += `<div class="page" style="position: relative; width: 200%; height: ${page.view[3]}px; overflow: hidden; margin-bottom: 20px; margin: 0 auto;">${textItems}</div>`;
          console.log(html);

          // Extract images from the page
          const images = await extractImagesFromPage(page);
          console.log(images);

          if (images.length > 0) {
            imagesByPage[pageNum] = images;
            // Add images to HTML content
            images.forEach((imgBase64, imgIndex) => {
              html += `<div class="page-image" style="position: relative; margin-top: 10px;">
                        <img src="${imgBase64}" alt="Image on page ${pageNum}, ${imgIndex}" style="max-width: 100%; height: auto;" />
                      </div>`;
            });
          }
        }

        // Set state to render images
        setPageImages(imagesByPage);

        // Navigate to the HTML download page with the generated HTML content
        navigate("/htmldownload", {
          state: { htmlContent: html, fileName: file.name, pdfFile: file },
        });

        toastr.success("PDF converted to HTML successfully!", "Success");
      } catch (err) {
        console.error(err);
        setError("Failed to convert PDF to HTML.");
        toastr.error("Failed to convert PDF to HTML.", "Error");
      } finally {
        setLoading(false);
      }
    } else {
      setError("Unsupported file type. Please upload a PDF.");
      setLoading(false);
    }
  };

  const extractImagesFromPage = async (page) => {
    const operatorList = await page.getOperatorList(); // Get all the operators on the page
    const images = [];

    // Iterate over the operators
    for (let i = 0; i < operatorList.fnArray.length; i++) {
      // Check for image operators (paintImageXObject indicates an image)
      if (operatorList.fnArray[i] === pdfjs.OPS.paintImageXObject) {
        const imgIndex = operatorList.argsArray[i][0]; // Get the image index
        const img = await page.objs.get(imgIndex); // Retrieve the image object

        if (img && img.data && img.data.length > 0) {
          const canvas = document.createElement("canvas");
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext("2d");

          try {
            // Create ImageData from raw image data
            const imageData = new ImageData(
              new Uint8ClampedArray(img.data),
              img.width,
              img.height
            );
            ctx.putImageData(imageData, 0, 0);

            // Convert the canvas to a base64 image
            const base64Image = canvas.toDataURL("image/png");
            images.push(base64Image); // Store the image as base64
          } catch (error) {
            console.error("Error processing image:", error);
          }
        }
      }
    }

    return images; // Return the list of base64 images
  };

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-center justify-center bg-[#EFEFEF] relative">
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center bg-[#F5F5F5] bg-opacity-75 z-50">
          <Loader />
        </div>
      )}

      {!file ? (
        <div className="w-full py-10">
          <div className="mx-auto text-center mb-10">
            <h2 className="text-[38px] md:text-6xl font-bold text-[#3F3F3F]">
              Convert PDF to HTML for free
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mt-5 mx-5">
              Convert your PDF to an HTML format instantly.
            </p>
          </div>
          <ValidatedFileInput
            onFilesSelected={handleFileSelected}
            useIcon={false}
          />
        </div>
      ) : (
        <div className="w-full flex flex-col items-center sm:mb-[150px] mb-[35px] mt-4">
          <button
            onClick={handleConvert}
            className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-2 sm:px-[65px] px-16 rounded-full mt-4"
          >
            Convert
          </button>
          <div className="w-full flex flex-wrap justify-center mb-4 mt-7">
            {fileDataURL && (
              <Document
                file={fileDataURL}
                onLoadSuccess={onDocumentLoadSuccess}
                onLoadError={(err) => {
                  console.error(err);
                  setError("Failed to load PDF.");
                  toastr.error("Failed to load PDF.", "Error");
                }}
              >
                {Array.from(new Array(numPages), (el, index) => (
                  <div
                    key={`page_${index + 1}`}
                    className="m-2 p-2 border-2 border-white bg-white inline-block rounded"
                  >
                    <Page pageNumber={index + 1} width={250} />
                    {pageImages[index + 1] &&
                      pageImages[index + 1].map((img, imgIndex) => (
                        <img
                          key={`img_${index + 1}_${imgIndex}`}
                          src={img}
                          alt={`Page ${index + 1} Image ${imgIndex}`}
                          className="mt-2"
                        />
                      ))}
                  </div>
                ))}
              </Document>
            )}
          </div>

          {error && <p className="text-red-500">Error: {error}</p>}
        </div>
      )}
    </div>
  );
}

export default PdfToHtml;

// import React, { useEffect, useState } from "react";
// import { Document, Page, pdfjs } from "react-pdf";
// import "react-pdf/dist/esm/Page/TextLayer.css";
// import "react-pdf/dist/esm/Page/AnnotationLayer.css";
// import toastr from "toastr";
// import "toastr/build/toastr.min.css";
// import ValidatedFileInput from "./ValidateFileInput";
// import { useNavigate } from "react-router-dom";
// import Loader from "../components/Loader";
// import { analytics, logEvent } from "../Firebase";

// pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.mjs`;

// function PdfToHtml() {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [file, setFile] = useState(null);
//   const [fileDataURL, setFileDataURL] = useState(null);
//   const [numPages, setNumPages] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     logEvent(analytics, "pdfTohtmlpage.web", {
//       page_path: location.pathname,
//       page_title: document.title,
//     });
//   }, [location]);

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const handleFileSelected = (selectedFile) => {
//     if (selectedFile) {
//       const reader = new FileReader();
//       reader.onload = (e) => {
//         setFile(selectedFile);
//         setFileDataURL(e.target.result);
//       };
//       reader.readAsDataURL(selectedFile);
//     }
//   };

//   const handleConvert = async () => {
//     if (!file) {
//       setError("Please select a file first.");
//       return;
//     }

//     setLoading(true);
//     setError(null);

//     if (file.type === "application/pdf") {
//       try {
//         const arrayBuffer = await file.arrayBuffer();
//         const pdf = await pdfjs.getDocument({ data: arrayBuffer }).promise;

//         let html = "<div>";

//         // Loop through each page in the PDF
//         for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
//           const page = await pdf.getPage(pageNum);

//           // Extract text content
//           const textContent = await page.getTextContent();
//           const textItems = textContent.items.map((item) => item.str).join(" ");
//           html += `<div class="page"><p>${textItems}</p></div>`;

//           // Extract images from the page
//           const images = await extractImagesFromPage(page);
//           if (images.length > 0) {
//             images.forEach((imgDataUrl, idx) => {
//               html += `<div class="page"><img src="${imgDataUrl}" alt="Image ${pageNum}-${idx}" /></div>`;
//             });
//           }
//         }

//         html += "</div>";

//         // Navigate to the HTML download page
//         navigate("/htmldownload", {
//           state: { htmlContent: html, fileName: file.name, pdfFile: file },
//         });

//         toastr.success("PDF converted to HTML successfully!", "Success");
//       } catch (err) {
//         console.error(err);
//         setError("Failed to convert PDF to HTML.");
//         toastr.error("Failed to convert PDF to HTML.", "Error");
//       } finally {
//         setLoading(false);
//       }
//     } else if (file.type.startsWith("image/")) {
//       try {
//         const htmlContent = `<div class="page"><img src="${fileDataURL}" alt="Image PDF" /></div>`;

//         navigate("/htmldownload", {
//           state: { htmlContent, fileName: file.name, pdfFile: file },
//         });

//         toastr.success("Image converted to HTML successfully!", "Success");
//       } catch (err) {
//         console.error(err);
//         setError("Failed to convert image to HTML.");
//         toastr.error("Failed to convert image to HTML.", "Error");
//       } finally {
//         setLoading(false);
//       }
//     } else {
//       setError("Unsupported file type. Please upload a PDF or an image.");
//       setLoading(false);
//     }
//   };

//   const extractImagesFromPage = async (page) => {
//     const operatorList = await page.getOperatorList();
//     const images = [];

//     for (let i = 0; i < operatorList.fnArray.length; i++) {
//       if (operatorList.fnArray[i] === pdfjs.OPS.paintImageXObject) {
//         const imgIndex = operatorList.argsArray[i][0]; // Get image index
//         const img = await page.objs.get(imgIndex); // Get the image object

//         if (img && img.data && img.data.length > 0) {
//           // Only proceed if the image data is valid and has non-zero length
//           const canvas = document.createElement("canvas");
//           canvas.width = img.width;
//           canvas.height = img.height;
//           const ctx = canvas.getContext("2d");

//           try {
//             // Validate image data before putting it on the canvas
//             const imageData = new ImageData(
//               new Uint8ClampedArray(img.data),
//               img.width,
//               img.height
//             );
//             ctx.putImageData(imageData, 0, 0);

//             // Convert canvas to Base64-encoded PNG
//             const base64Image = canvas.toDataURL("image/png");

//             // Store the base64 image
//             images.push(base64Image);
//           } catch (error) {
//             console.error("Error processing image data:", error);
//           }
//         }
//       }
//     }

//     return images;
//   };

//   const onDocumentLoadSuccess = ({ numPages }) => {
//     setNumPages(numPages);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center bg-[#EFEFEF] relative ">
//       {loading && (
//         <div className="fixed inset-0 flex items-center justify-center bg-[#F5F5F5] bg-opacity-75 z-50">
//           <Loader />
//         </div>
//       )}

//       {!file ? (
//         <div className="w-full py-10">
//           <div className="w-full py-10">
//             <div className="mx-auto text-center mb-10">
//               <h2 className="text-[38px] md:text-6xl font-bold text-[#3F3F3F]">
//                 Convert PDF to HTML for free
//               </h2>
//               <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mt-5 mx-5">
//                 Convert your PDF to an HTML format instantly.
//               </p>
//             </div>
//             <ValidatedFileInput onFilesSelected={handleFileSelected} useIcon={false} />
//           </div>
//         </div>
//       ) : (
//         <div className="w-full flex flex-col items-center sm:mb-[150px] mb-[35px] mt-4">
//           <button
//             onClick={handleConvert}
//             className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold py-2 sm:px-[65px] px-16 rounded-full mt-4"
//           >
//             Convert
//           </button>
//           <div className="w-full flex flex-wrap justify-center mb-4 mt-7">
//             {fileDataURL && (
//               <Document
//                 file={fileDataURL}
//                 onLoadSuccess={onDocumentLoadSuccess}
//                 onLoadError={(err) => {
//                   console.error(err);
//                   setError("Failed to load PDF.");
//                   toastr.error("Failed to load PDF.", "Error");
//                 }}
//               >
//                 {Array.from(new Array(numPages), (el, index) => (
//                   <div key={`page_${index + 1}`} className="m-2 p-2 border-2 border-white bg-white inline-block rounded">
//                     <Page pageNumber={index + 1} width={250} />
//                   </div>
//                 ))}
//               </Document>
//             )}
//           </div>

//           {error && <p className="text-red-500">Error: {error}</p>}
//         </div>
//       )}
//     </div>
//   );
// }

// export default PdfToHtml;
