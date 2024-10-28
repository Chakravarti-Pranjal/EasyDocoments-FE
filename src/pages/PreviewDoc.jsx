import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import mammoth from "mammoth";
import { GoPlus } from "react-icons/go";

const DocViewerComponent = ({ useIcon }) => {
  const [file, setFile] = useState(null);
  const [html, setHtml] = useState("");
  const [loading, setLoading] = useState(false);
  const [showScrollDown, setShowScrollDown] = useState(false);

  window.scrollTo({ top: 0, behavior: "auto" });

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files && files[0]) {
      setFile(files[0]);
    }
  };

  const onChooseFileClick = () => {
    const fileInput = document.getElementById("file-input");
    if (fileInput) {
      fileInput.click();
    }
  };

  useEffect(() => {
    const convertFileToHtml = async (file) => {
      setLoading(true);
      const reader = new FileReader();
      reader.onload = async (event) => {
        const arrayBuffer = event.target.result;
        const { value } = await mammoth.convertToHtml({ arrayBuffer });
        setHtml(value);
        setLoading(false);
      };
      reader.readAsArrayBuffer(file);
    };

    if (file) {
      convertFileToHtml(file);
    }
  }, [file]);

  const handleScroll = (event) => {
    const { scrollTop, scrollHeight, clientHeight } = event.target;
    setShowScrollDown(scrollTop + clientHeight < scrollHeight - 10);
  };

  return (
    <div
      className={`min-h-fit flex flex-col items-center bg-[#efefef] ${
        file ? "py-10" : "py-20"
      }`}
    >
      {file === null ? (
        <>
          <div className="mx-auto text-center mb-10">
            <h2 className="text-5xl font-bold text-[#3F3F3F]">
              Read Word Documents with Ease
            </h2>
            <p className="md:leading-8 md:mt-9 md:text-lg md:mx-auto text-sm mt-5 mx-5">
              Our platform allows you to upload your Word files and instantly
              preview them.
              <br className="md:block hidden" />
              Review documents quickly without the hassle of downloads.
            </p>
          </div>
          {loading ? (
            <div className="h-[400px] inset-0 flex items-center justify-center bg-opacity-50 z-50">
              <Loader />
            </div>
          ) : (
            <div
              className={`text-center mx-auto shadow-md px-5 py-40 md:w-96 w-[21.6rem] rounded-3xl bg-white ${
                useIcon
                  ? "w-[280px] flex justify-center items-center rounded-lg"
                  : ""
              }`}
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onClick={onChooseFileClick}
            >
              <input
                id="file-input"
                type="file"
                accept=".docx"
                onChange={handleFileChange}
                className="hidden"
              />
              {useIcon ? (
                <div className="text-4xl rounded-full p-4 bg-[#0CA3A9] text-white hover:bg-[#30aab1]">
                  <GoPlus />
                </div>
              ) : (
                <>
                  <button className="bg-[#44B7BC] hover:bg-[#30aab1] mt-5 text-white font-semibold py-3 px-16 rounded-full mb-5">
                    Select Files
                  </button>
                  <p>
                    Drag and drop files directly into the <br /> box to upload.
                  </p>
                </>
              )}
            </div>
          )}
        </>
      ) : (
        <div className="w-full max-w-2xl">
          <div className="w-full flex justify-center items-center mx-auto">
            <button
              onClick={() => setFile(null)}
              className="bg-red-300 hover:bg-red-400 text-white font-semibold py-3 px-[3.2rem]  mb-10 rounded-full inline-block"
            >
              Close
            </button>
          </div>
          <div
            className="doc-viewer border border-gray-300 p-6 bg-white overflow-y-auto relative "
            style={{ height: "700px" }}
            dangerouslySetInnerHTML={{ __html: html }}
            onScroll={handleScroll}
          />
        </div>
      )}
    </div>
  );
};

DocViewerComponent.propTypes = {
  useIcon: PropTypes.bool,
};

export default DocViewerComponent;
