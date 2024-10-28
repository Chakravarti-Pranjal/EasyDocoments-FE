import React from "react";
import { NavLink } from "react-router-dom";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import addPage from "../../public/assets/addPage.svg";
import addPage2 from "../../public/assets/addPage2.svg";
import reorder from "../../public/assets/reorder.svg";
import reorder2 from "../../public/assets/reorder2.svg";
import addImg from "../../public/assets/addImg.svg";
import addImg2 from "../../public/assets/addImg2.svg";
import allTools from "../../public/assets/all.svg";
import img2p from "../../public/assets/i2p.svg";
import img2p2 from "../../public/assets/i2p2.svg";
import compress from "../../public/assets/compress.svg";
import compress2 from "../../public/assets/compress2.svg";
import split from "../../public/assets/split.svg";
import split2 from "../../public/assets/split2.svg";
import rotate from "../../public/assets/rotate.svg";
import rotate2 from "../../public/assets/rotate2.svg";
import pdf2html from "../../public/assets/p2hl.svg";
import pdf2html1 from "../../public/assets/pdfTohtml.svg";
import AddPageNum from "../../public/assets/addPagenum.svg";
import AddPageNum2 from "../../public/assets/adPageNum2.svg";
import merge from "../../public/assets/merge.svg";
import merge1 from "../../public/assets/merge1.svg";
import protect1 from "../../public/assets/protect1.svg";
import protect2 from "../../public/assets/protect2.svg";
import remove from "../../public/assets/Vector.svg";
import remove2 from "../../public/assets/remove2.svg";
import pdf2word1 from "../../public/assets/pdf2word1.svg";
import pdf2word2 from "../../public/assets/pdf2word2.svg";
import addSign1 from "../../public/assets/addSign1.svg";
import addSign2 from "../../public/assets/addSign2.svg";
import read1 from "../../public/assets/read1.png";
import read2 from "../../public/assets/read2.png";
import book1 from "../../public/assets/book1.svg";
import book2 from "../../public/assets/book2.svg";

import { analytics, logEvent } from "../Firebase";

function Tools() {
  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "Tool.web"); // Correct usage of logEvent
  }, []);
  return (
    <div
      className="w-full bg-[#F1FEFF] pb-10 font-[inter]"
      id="tools"
      name="tools"
    >
      <h2 className="font-bold place-items-center flex justify-center text-black text-3xl px-5 md:px-0 md:text-4xl md:pt-32 pt-16 text-center leading-10 font-[inter]">
        Powerful PDF Tools at Your <br className="hidden md:block" /> Fingertips
      </h2>

      <div className="lg:mx-auto grid lg:grid-cols-4 gap-8 text-center py-10 pt-20 cursor-pointer lg:w-[980px] md:grid-cols-3 md:mx-10 mx-20">
        {/* Merge PDf */}
        <NavLink to="/merge">
          <div className="bg-[#9747FF26]  rounded-2xl p-4 py-10 hover:border-[#9747FF26] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={merge1}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={merge}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Merge Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Combine multiple PDFs <br /> into one seamless PDF <br /> on the
              go.
            </p>
          </div>
        </NavLink>

        {/* Split pdf */}
        <NavLink to="/split">
          <div className="bg-[#09CE1433]  rounded-2xl px-4 py-10 hover:border-[#09CE1433] border-2 border-transparent hover:border-2 ">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={split}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={split2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform scale-[1.38] rounded-full opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Split Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Split large documents <br /> into smaller, manageable <br /> files
            </p>{" "}
          </div>
        </NavLink>

        {/* Compress Pdf */}
        <NavLink to="/compress">
          <div className="bg-[#E55F6133]  rounded-2xl px-4 py-10 hover:border-[#E55F6133] border-2 border-transparent hover:border-2 ">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={compress}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={compress2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform scale-110 rounded-full opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Compress Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Reduce file size without <br /> losing quality for easier <br />{" "}
              sharing
            </p>{" "}
          </div>
        </NavLink>

        {/*  Read Pdf */}
        <NavLink to="/read">
          <div className="bg-[#7A980133] rounded-2xl px-4 py-10 hover:border-[#FF9C3333] border-2 border-transparent hover:border-2">
        {/*  Read Pdf */}
        <NavLink to="/read">
          <div className="bg-[#7A980133] rounded-2xl px-4 py-10 hover:border-[#FF9C3333] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={read1}
                src={read1}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={read2}
                src={read2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Read Pdf
              Read Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Read your documents <br /> quickly and easily in <br /> just a few
              steps.
              Read your documents <br /> quickly and easily in <br /> just a few
              steps.
            </p>{" "}
          </div>
        </NavLink>

        {/*  Add sign */}
        <NavLink to="/add-sign">
          <div className="bg-[#CE650933] rounded-2xl px-4 py-10 hover:border-[#FF9C3333] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={addSign1}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={addSign2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Add Sign
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Sign your documents <br /> quickly and easily in <br /> just a few
              steps.
            </p>{" "}
          </div>
        </NavLink>

        {/* Protect Pdf */}
        <NavLink to="/protect">
          <div className="bg-[#059C9C33]  rounded-2xl px-4 py-10 hover:border-[#059C9C33] border-2 border-transparent hover:border-2 ">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={protect1}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={protect2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Protect Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Add passwords and <br /> permissions to protect your <br />{" "}
              sensitive documents
            </p>{" "}
          </div>
        </NavLink>

        {/* Protect Pdf */}
        <NavLink to="/protect">
          <div className="bg-[#059C9C33]  rounded-2xl px-4 py-10 hover:border-[#059C9C33] border-2 border-transparent hover:border-2 ">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={protect1}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={protect2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Protect Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Add passwords and <br /> permissions to protect your <br />{" "}
              sensitive documents
            </p>{" "}
          </div>
        </NavLink>

        {/* Rotate Pdf */}
        <NavLink to="/rotate">
          {" "}
          <div className="bg-[#EE345033]  rounded-2xl px-4 py-10 hover:border-[#EE345033] border-2 border-transparent hover:border-2 ">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={rotate}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={rotate2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full transition-all duration-700 delay-200 ease-in-out transform scale-105 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Rotate Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Rotate your PDF pages <br /> to the correct orientation <br />{" "}
              quickly and easily.
            </p>{" "}
          </div>
        </NavLink>

        {/*  PDF to Doc */}
        <NavLink to="/pdf">
          <div className="bg-[#FF9C3322] rounded-2xl px-4 py-10 hover:border-[#FF9C3333] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={pdf2word1}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={pdf2word2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              PDF to Doc
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Convert PDFs to Word <br /> documents, editable in <br /> just a
              few clicks.
            </p>{" "}
          </div>
        </NavLink>

        {/* Reorder Pdf */}
        <NavLink to="/reorder">
          <div className="bg-[#7033FF33]  rounded-2xl px-4 py-10 hover:border-[#7033FF33] border-2 border-transparent hover:border-2 ">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={reorder}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={reorder2}
                alt="image to pdf icon on hover"
                className="absolute top-1 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform scale-[1.15] rounded-full opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Reorder Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Easily reorder pages in <br /> your PDFs, organize them <br />{" "}
              just the way you need.
            </p>{" "}
          </div>
        </NavLink>

        {/* remove page */}
        <NavLink to="/remove">
          <div className="bg-[#CC16AB26] rounded-2xl px-4 py-10 hover:border-[#CC16AB26] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={remove}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={remove2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[21px] leading-[44px] font-medium">
              Remove Page
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Remove unwanted <br /> pages from your PDF <br /> seamlessly on
              the go.
            </p>{" "}
          </div>
        </NavLink>

        {/* Add Blank Page */}
        <NavLink to="/add-blank-page">
          <div className="bg-[#2EDE5733]  rounded-2xl p-4 py-10 hover:border-[#2EDE5733] border-2 border-transparent hover:border-2 ">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={addPage}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={addPage2}
                alt="image to pdf icon on hover"
                className="absolute top-1 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform scale-[1.38] rounded-full opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Add Blank Page
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Quickly add blank pages <br /> to your PDFs, insert them <br />{" "}
              anywhere effortlessly.
            </p>{" "}
          </div>
        </NavLink>

        {/* Image to PDf */}
        <NavLink to="image-to-pdf">
          <div className="bg-[#FF33BB33]  rounded-2xl p-4 py-10 hover:border-[#FF33BB33] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={img2p}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={img2p2}
                alt="image to pdf icon on hover"
                className="absolute top-1 left-1 w-full h-full transition-all duration-700 delay-200 ease-in-out transform scale-[1.38] rounded-full opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Image to Pdf
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Combine multiple images <br /> into one seamless PDF <br /> on the
              go.
            </p>
          </div>
        </NavLink>

        {/*Add images */}
        <NavLink to="/add-image">
          <div className="bg-[#33A0FF33]  rounded-2xl px-4 py-10 hover:border-[#33A0FF33] border-2 border-transparent hover:border-2 ">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={addImg}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full transition-all duration-500 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={addImg2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-1 w-full h-full transition-all duration-500 delay-200 ease-in-out transform scale-[1.75] rounded-full opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Add Image
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Add images to your PDFs <br /> with ease, enhance your <br />{" "}
              documents quickly.
            </p>{" "}
          </div>
        </NavLink>

        {/*Image to PDF */}
        {/* <NavLink to="image-to-pdf">
          <div className="bg-[#117EAE33] rounded-2xl px-4 py-10 hover:border-[#117EAE33] border-2 border-transparent hover:border-2">
            <img
              src={img2pdf}
              alt="image to pdf icon"
              className="mx-auto w-[60px] h-[60px] mb-2"
            />
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              Image to PDF
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Mark up your documents <br /> with notes, highlights, and <br />{" "}
              drawings
            </p>{" "}
          </div>
        </NavLink> */}

        {/*PDF to HTML */}
        <NavLink to="/html">
          <div className="bg-[#BBDE2E33] rounded-2xl px-4 py-10 hover:border-[#BBDE2E33] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={pdf2html1}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={pdf2html}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              PDF to HTML
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Quickly convert PDFs to <br /> clean HTML formats for <br /> easy
              web integration.
            </p>{" "}
          </div>
        </NavLink>

        {/* add page number */}
        <NavLink to="/add">
          <div className="bg-[#33FFCF33] rounded-2xl px-4 py-10 hover:border-[#33FFCF33] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={AddPageNum2}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={AddPageNum}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[21px] leading-[44px] font-medium">
              Add Page Number
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Easily add page numbers <br /> to your PDFs, customize <br />{" "}
              placement and style.
            </p>{" "}
          </div>
        </NavLink>

        {/* preview word document */}
        <NavLink to="/previewdocument">
          <div className="bg-[#01985C33] rounded-2xl px-4 py-10 hover:border-[#01985C]/50 border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={book1}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={book2}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[21px] leading-[44px] font-medium">
              Read Doc
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Simply upload, and see it exactly as it is, without the extra
              steps
            </p>{" "}
          </div>
        </NavLink>

        <NavLink to="/htmlpdf">
          <div className="bg-[#BBDE2E33] rounded-2xl px-4 py-10 hover:border-[#BBDE2E33] border-2 border-transparent hover:border-2">
            <div className="relative group w-[60px] h-[60px] mx-auto mb-2 overflow-hidden">
              <img
                src={pdf2html}
                alt="image to pdf icon"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform group-hover:opacity-0"
              />
              <img
                src={pdf2html1}
                alt="image to pdf icon on hover"
                className="absolute top-0 left-0 w-full h-full object-fit transition-all duration-700 delay-200 ease-in-out transform scale-100 opacity-0 group-hover:rounded-none group-hover:opacity-100"
              />
            </div>
            <h3 className="text-[#3F3F3F] text-[22px] leading-[44px] font-medium">
              HTML to PDF
            </h3>
            <p className="text-[#3F3F3F] text-[14px]">
              Quickly convert PDFs to <br /> clean HTML formats for <br /> easy
              web integration.
            </p>{" "}
          </div>
        </NavLink>
      </div>
    </div>
  );
}

export default Tools;
