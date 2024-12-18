import React, { useState } from "react";
import { GoPlus } from "react-icons/go";

const Sign = ({
  isAddingSign,
  setIsAddingSign,
  onSignatureUpload,
  signatures,
  setSignatures,
  setShowSignModal,
}) => {
  const [uploadedSign, setUploadedSign] = useState(null);

  // Handle signature upload
  const handleSignatureUpload = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedSign(reader.result); // Store the uploaded signature (Base64)
      onSignatureUpload(reader.result); // Pass it back to the parent (FillAndSign)
    };
    reader.readAsDataURL(file);
  };

  const onChooseFileClick = () => {
    const fileInput = document.getElementById("file-input");
    if (fileInput) {
      fileInput.click();
    }
  };

  return (
    <div
      className="absolute top-24 left-20 mx-auto z-50 bg-white border py-14 px-5 rounded-xl shadow-lg flex flex-col items-center "
      onClick={onChooseFileClick}
    >
      <div className="text-xl rounded-full p-1 mb-1 bg-[#0CA3A9] text-white hover:bg-[#30aab1]">
        <GoPlus />
      </div>
      <label className="text-sm">Add Signature</label>
      <input
        type="file"
        accept="image/*"
        id="file-input"
        onChange={handleSignatureUpload}
        className="mt-2 hidden"
      />
    </div>
  );
};

export default Sign;
