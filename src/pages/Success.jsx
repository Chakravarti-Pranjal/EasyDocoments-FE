// import React, { useState } from "react";
// import { useLocation } from "react-router-dom";
// import { Document, Page } from "react-pdf";
// import "react-pdf/dist/esm/Page/TextLayer.css";
// import "react-pdf/dist/esm/Page/AnnotationLayer.css";

// function SuccessPage() {
//   const location = useLocation();
//   const { state } = location || {};
//   const { file, downloadUrl } = state || {};

//   const [showPreview, setShowPreview] = useState(false);
//   const [numPages, setNumPages] = useState(null); // State to store the number of pages

//   console.log("Received file:", file);
//   console.log("Received downloadUrl:", downloadUrl);

//   if (!file || !downloadUrl) {
//     return <p>Error: No file to preview or download!</p>;
//   }

//   // Handle DOCX download
//   const handleDownload = () => {
//     const link = document.createElement("a");
//     link.href = downloadUrl;
//     link.download = "converted_file.docx"; // You can customize the filename here
//     document.body.appendChild(link);
//     link.click();
//     document.body.removeChild(link);
//   };

//   // Toggle PDF preview visibility
//   const togglePreview = () => {
//     setShowPreview(!showPreview);
//   };

//   // Function called when the PDF is successfully loaded to set the number of pages
//   const onDocumentLoadSuccess = ({ numPages }) => {
//     setNumPages(numPages);
//   };

//   return (
//     <div className="flex flex-col items-center w-full bg-[#EFEFEF] py-10">
//       <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[450px]">
//         <p className="text-green-600 font-medium mb-6">
//           Congratulations! Your PDF with Doc's has been processed.
//         </p>
//         <div className="flex flex-col items-center">
//           <button
//             onClick={handleDownload}
//             className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold rounded-full mt-4 px-7 py-3"
//           >
//             Download
//           </button>

//           <button
//             onClick={togglePreview}
//             className="bg-[#059C9C30] hover:bg-[#30aab1] border-2 border-[#117fae1e] text-white font-semibold  mt-5 rounded-full shadow-md transition duration-300 px-7 py-3"
//           >
//             {showPreview ? "Closed" : "Preview"}
//           </button>
//           {showPreview && file && (
//             <div className="flex flex-col items-center">
//               <Document file={file} onLoadSuccess={onDocumentLoadSuccess}>
//                 {/* Loop through all pages and render them */}
//                 {Array.from(new Array(numPages), (el, index) => (
//                   <Page
//                     key={`page_${index + 1}`}
//                     pageNumber={index + 1}
//                     width={600}
//                   />
//                 ))}
//               </Document>
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

// export default SuccessPage;

import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import { Document, Page } from "react-pdf";
import "react-pdf/dist/esm/Page/TextLayer.css";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

function SuccessPage() {
  const location = useLocation();
  const { state } = location || {};
  const { file, downloadUrl } = state || {};

  const [showPreview, setShowPreview] = useState(false);
  const [numPages, setNumPages] = useState(null); // State to store the number of pages

  console.log("Received file:", file);
  console.log("Received downloadUrl:", downloadUrl);

  if (!file || !downloadUrl) {
    return <p>Error: No file to preview or download!</p>;
  }

  // Handle DOCX download
  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = "converted_file.docx"; // You can customize the filename here
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Toggle PDF preview visibility
  const togglePreview = () => {
    setShowPreview(!showPreview);
  };

  // Function called when the PDF is successfully loaded to set the number of pages
  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
  };

  return (
    <div className="flex flex-col items-center w-full bg-[#EFEFEF] py-10">
      <div className="flex flex-col items-center justify-center sm:mb-3 min-h-[450px]">
        <p className="text-green-600 font-medium mb-6">
          Congratulations! Your PDF with Doc's has been processed.
        </p>
        <div className="flex flex-col items-center">
          <button
            onClick={handleDownload}
            className="bg-[#44B7BC] hover:bg-[#30aab1] text-white font-semibold rounded-full mt-4 px-7 py-3"
          >
            Download
          </button>

          <button
            onClick={togglePreview}
            className={`border-2 text-white font-semibold mt-5 rounded-full shadow-md transition duration-300 px-7 py-2 ${
              showPreview
                ? "mt-5 mb-10 bg-red-300 hover:bg-red-400 text-white font-semibold px-7 py-3 rounded-full"
                : "bg-[#059C9C30] hover:bg-[#30aab1] border-[#117fae1e]"
            }`}
          >
            {showPreview ? "Closed" : "Preview"}
          </button>
          {showPreview && file && (
            <div className="flex flex-col items-center">
              <Document file={file} onLoadSuccess={onDocumentLoadSuccess}>
                {/* Loop through all pages and render them */}
                {Array.from(new Array(numPages), (el, index) => (
                  <Page
                    key={`page_${index + 1}`}
                    pageNumber={index + 1}
                    width={600}
                  />
                ))}
              </Document>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default SuccessPage;
