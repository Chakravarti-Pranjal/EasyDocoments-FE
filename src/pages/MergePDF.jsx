import React from "react";
import Uploading from "../components/Uploading";
import { analytics, logEvent } from "../Firebase";
import { useEffect } from "react";

const MergePDF = () => {
  useEffect(() => {
    logEvent(analytics, "mergepdf.web", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);
  return (
    <div className="w-full bg-[#EFEFEF] py-10">
      <Uploading />
    </div>
  );
};

export default MergePDF;
