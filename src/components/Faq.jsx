import React, { useState, useEffect } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa"; // Import icons for dropdown
import icon from "../../public/assets/faq.svg";
import { faqs } from "./Faq";
import { analytics, logEvent } from "../Firebase";
const Faq = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [active, setActive] = useState(Object.keys(faqs)[0]);

  useEffect(() => {
    // Scroll to the top when the component is mounted
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // Track a page view event
    logEvent(analytics, "Faq.web");
    // Correct usage of logEvent
  }, []);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  let questionIndex = 0; // Initialize question index

  return (
    <>
      <div
        className=" w-full text-center font-[inter] mx-auto relative lg:bottom-[181px]"
        id="faq"
        name="faq"
      >
        <div className="bg-[#F9FFFF]  md:pt-48 py-10 md:h-[450px] ">
          <h2 className="md:text-5xl font-bold text-4xl">
            Frequently asked questions
          </h2>
          <p className="text-[#727171] pt-5 md:text-xl md:px-0 px-5">
            Explore common questions about Easy Docoments, from{" "}
            <br className="md:block hidden" /> file uploads to features.
          </p>
        </div>
        <div className="lg:w-[1100px] mx-auto pb-10 ">
          {/* faq keys  */}
          <div className="flex flex-wrap w-full gap-4 items-center justify-center  relative md:bottom-[76px] cursor-pointer text-center lg:w-[900px] lg:mx-auto md:gap-4 md:mx-10 ">
            {Object.keys(faqs).map((category, index) => {
              return (
                <button
                  key={index}
                  onClick={() => setActive(category)}
                  className={`p-2 px-3 lg:px-10 md:px-6  border-[#0CA3A9] border rounded-full text-[#117EAEB5] text-lg hover:bg-[#63c9c93b] ${
                    active === category
                      ? "bg-[#088A8A] text-white hover:text-[#117EAEB5]"
                      : ""
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* faq question and answers */}
          <div className="bg-[#f5fafb83]  pb-20 rounded-3xl border-8 border-white shadow-slate-100 shadow-sm md:p-12 p-2 mt-2  lg:mx-auto md:mx-4 ">
            {faqs[active].map((item, index) => {
              return (
                <div key={index} className="cursor-pointer bg-[#FFFFFF] mb-3 py-5 text-2xl p-2 rounded-3xl  h-auto transition-colors font-[inter] text-left">
                  <div
                    className="flex items-center "
                    onClick={() => handleToggle(index)}
                  >
                    <span className=" flex-1 flex  items-center text-lg  font-[inter]">
                      <div className="px-5 text-[#727171] ">
                        <img
                          src={icon}
                          className="bg-[#117EAE0D] md:p-2 p-1 rounded-xl "
                        />
                      </div>
                      {item.question}
                    </span>

                    <span className="ml-2   text-[#117fae69] p-1 rounded-full bg-[#117EAE0D] hover:text-[#117faeec] font-[inter]">
                      {openIndex === index ? (
                        <FaChevronUp className=" bg-[#117fae02] md:p-2 md:w-10 md:h-10 " />
                      ) : (
                        <FaChevronDown className=" bg-[#117fae04] md:p-2 md:w-10 md:h-10 " />
                      )}
                    </span>
                  </div>
                  {openIndex === index && (
                    <p className="font-normal text-left mt-2  text-base font-[inter] px-5 text-[#727171]">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default Faq;
