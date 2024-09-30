import { useState } from "react";
import { FaSortDown } from "react-icons/fa";

function CustomSelect() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedOption, setSelectedOption] = useState("Low Quality");

  const toggleDropdown = () => setIsOpen(!isOpen);
  const selectOption = (option) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  return (
    <div className="relative w-full">
      {/* Selected value (button) */}
      <div
        className="text-[#5e6570] items-center  font-semibold py-[0.75rem] px-3 w- rounded-full mt-5 mb-1 cursor-pointer border border-[#8E98A8] text-sm  w-full  flex  justify-between"
        onClick={toggleDropdown}
      >
        <span className=" w-32">{selectedOption}</span>

        {/* Chevron icon */}
        <FaSortDown className="ml-4  text-xl relative bottom-1" />
      </div>

      {/* Dropdown options */}
      {isOpen && (
        <div className="absolute w-full mt-1 bg-white border border-gray-300 rounded-xl shadow-lg z-10 py-4">
          <div
            className="hover:bg-[#059C9C0A] py-2.5 px-4 cursor-pointer"
            onClick={() => selectOption("Low Quality")}
          >
            Low Quality
          </div>
          <div
            className="hover:bg-[#059C9C0A] py-2.5 px-4 cursor-pointer"
            onClick={() => selectOption("Medium Quality")}
          >
            Medium Quality
          </div>
          <div
            className="hover:bg-[#059C9C0A] py-2.5 px-4 cursor-pointer"
            onClick={() => selectOption("High Quality")}
          >
            High Quality
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomSelect;
