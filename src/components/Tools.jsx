import React from "react";
import { useNavigate } from "react-router-dom";
import addPage from "../assets/addPage.svg";
import reorder from "../assets/reorder.svg";
import addImg from "../assets/addImg.svg";
import allTools from "../assets/all.svg";
import img2p from "../assets/i2p.svg";
import compress from "../assets/compress.svg";
import split from "../assets/split.svg";
import rotate from "../assets/rotate.svg";

// const tools = [
//   { name: "Read PDF", icon: img_remove, path: "/file", toolPath: "/read" },
//   { name: "Merge PDF", icon: img_merge, path: "/merge" },
//   { name: "Split PDF", icon: img_split, path: "/file", toolPath: "/split" },
//   { name: "Reorder PDF", icon: img_recorder, path: "/reorder" },
//   {
//     name: "Remove Pages",
//     icon: img_remove,
//     path: "/file",
//     toolPath: "/remove",
//   },
//   {
//     name: "Add Blank Page",
//     icon: img_blankPage,
//     path: "/file",
//     toolPath: "/add_blank",
//   },
//   { name: "PDF to Docs", icon: img_convert, path: "/convert" },
//   { name: "Add Signature", icon: add_page, path: "/add-signature" },
//   { name: "Compress PDF", icon: img_remove, path: "/compress" },

//   { name: "Protect PDF", icon: img_remove, path: "protect" },
//   { name: "Rotate PDF", icon: img_remove, path: "/rotate" },
// ];

function Tools() {
  const navigate = useNavigate();

  const handleClick = (path, toolPath) => {
    if (toolPath) {
      navigate(path, { state: { toolPath } });
    } else {
      navigate(path);
    }
  };

  return (
    <div className="w-full bg-[#F1FEFF] pb-10 font-[inter]">
      <h2 className="font-bold place-items-center flex justify-center text-black text-4xl pt-32 text-center leading-10 font-[inter]">
        Powerful PDF Tools at Your <br /> Fingertips
      </h2>

      <div className="lg:mx-auto grid lg:grid-cols-4 gap-8 text-center py-10 pt-20 cursor-pointer lg:w-[980px] md:grid-cols-3 md:mx-10">
        {/* Image to PDf */}
        <div className="bg-[#FF33BB33] rounded-2xl p-4 py-10 hover:border-[#FF33BB33] border-2 border-transparent hover:border-2 ">
          <img
            src={img2p}
            alt="image to pdf icon"
            className="mx-auto w-[64px] h-[64px] mb-2 hover:opacity-0 hover:bg-red-300"
          />
          <div>
            <img src="" className="mx-auto w-[64px] h-[64px] mb-2 hidden" />
          </div>
          <h3 className="text-[#3F3F3F] text-[24px] leading-[44px] font-medium">
            Image to Pdf
          </h3>
          <p className="text-[#3F3F3F] text-[14px]">
            Combine multiple files <br /> into one seemless PDF <br /> on the
            go.
          </p>{" "}
        </div>
        {/* Rotate Pdf */}
        <div className="bg-[#EE345033] rounded-2xl px-4 py-10 hover:border-[#EE345033] border-2 border-transparent hover:border-2 ">
          <img
            src={rotate}
            alt="image to pdf icon"
            className="mx-auto w-[64px] h-[64px] mb-2"
          />
          <h3 className="text-[#3F3F3F] text-[24px] leading-[44px] font-medium">
            Rotate Pdf
          </h3>
          <p className="text-[#3F3F3F] text-[14px]">
            Mark up your documents <br /> with notes, highlights,
          </p>{" "}
        </div>
        {/* Split pdf */}
        <div className="bg-[#09CE1433] rounded-2xl px-4 py-10 hover:border-[#09CE1433] border-2 border-transparent hover:border-2 ">
          <img
            src={split}
            alt="image to pdf icon"
            className="mx-auto w-[64px] h-[64px] mb-2"
          />
          <h3 className="text-[#3F3F3F] text-[24px] leading-[44px] font-medium">
            Split Pdf
          </h3>
          <p className="text-[#3F3F3F] text-[14px]">
            Split large documents <br /> into smaller, manageable <br /> files
          </p>{" "}
        </div>
        {/* Compress Pdf */}
        <div className="bg-[#E55F6133] rounded-2xl px-4 py-10 hover:border-[#E55F6133] border-2 border-transparent hover:border-2 ">
          <img
            src={compress}
            alt="image to pdf icon"
            className="mx-auto w-[64px] h-[64px] mb-2"
          />
          <h3 className="text-[#3F3F3F] text-[24px] leading-[44px] font-medium">
            Compress Pdf
          </h3>
          <p className="text-[#3F3F3F] text-[14px]">
            Reduce file size without <br /> losing quality for easier <br />{" "}
            sharing
          </p>{" "}
        </div>

        {/* Add Blank Page */}
        <div className="bg-[#2EDE5733] rounded-2xl p-4 py-10 hover:border-[#2EDE5733] border-2 border-transparent hover:border-2 ">
          <img
            src={addPage}
            alt="image to pdf icon"
            className="mx-auto w-[64px] h-[64px] mb-2"
          />
          <h3 className="text-[#3F3F3F] text-[24px] leading-[44px] font-medium">
            Add Blank Page
          </h3>
          <p className="text-[#3F3F3F] text-[14px]">
            Quickly convert PDFs to <br /> various formats, including <br />{" "}
            Word
          </p>{" "}
        </div>
        {/* Reorder Pdf */}
        <div className="bg-[#7033FF33] rounded-2xl px-4 py-10 hover:border-[#7033FF33] border-2 border-transparent hover:border-2 ">
          <img
            src={reorder}
            alt="image to pdf icon"
            className="mx-auto w-[64px] h-[64px] mb-2"
          />
          <h3 className="text-[#3F3F3F] text-[24px] leading-[44px] font-medium">
            Reorder Pdf
          </h3>
          <p className="text-[#3F3F3F] text-[14px]">
            Make edits to text, images, <br /> and more directly within <br />{" "}
            your PDFs
          </p>{" "}
        </div>
        {/*Add images */}
        <div className="bg-[#33A0FF33] rounded-2xl px-4 py-10 hover:border-[#33A0FF33] border-2 border-transparent hover:border-2 ">
          <img
            src={addImg}
            alt="image to pdf icon"
            className="mx-auto w-[64px] h-[64px] mb-2"
          />
          <h3 className="text-[#3F3F3F] text-[24px] leading-[44px] font-medium">
            Add Image
          </h3>
          <p className="text-[#3F3F3F] text-[14px]">
            Add passwords and <br /> permissions to protect your <br />{" "}
            sensitive documents
          </p>{" "}
        </div>
        {/* All Tools */}
        <div className="bg-[#117EAE33] rounded-2xl px-4 py-10 hover:border-[#117EAE33] border-2 border-transparent hover:border-2">
          <img
            src={allTools}
            alt="image to pdf icon"
            className="mx-auto w-[64px] h-[64px] mb-2"
          />
          <h3 className="text-[#3F3F3F] text-[24px] leading-[44px] font-medium">
            All Tools
          </h3>
          <p className="text-[#3F3F3F] text-[14px]">
            Mark up your documents <br /> with notes, highlights, and <br />{" "}
            drawings
          </p>{" "}
        </div>
      </div>
    </div>
  );
}

export default Tools;
