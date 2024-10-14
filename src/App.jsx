import React from "react";
import Home from "./pages/Home";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Privacy from "./components/Privacy";
import TermCondition from "./components/TermCondition";
import MergePDF from "./pages/MergePDF";
import CompressPDF from "./pages/CompressPDF";
import { SplitPDF } from "./pages/SplitPDF";
import ImageToPdf from "./pages/ImageToPdf";
import RotatePdf from "./pages/RotatePdf";
import ReorderPdf from "./pages/ReorderPdf";
import AddBlankPage from "./pages/AddBlankPage";
import Addimage from "./pages/Addimage";
import Downloadpreview from "./pages/Downloadpreview";
import PdfToDocs from "./pages/PdfTodoc";
import SuccessPage from "./pages/Success";
import PdfTohtml from "./pages/PdfTohtml";
import DownloadPage from "./pages/Downloadhtml";
import Addpagenumber from "./pages/Addpagenumber";
import AddSuccess from "./pages/Addsuccess";
import ProtectPdf from "./pages/ProtectPdf";
import RemovePage from "./pages/RemovePage";
import Removedownlad from "./pages/Removedownlad";
import AddSign from "./pages/AddSign";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/merge" element={<MergePDF />} />
          <Route path="/compress" element={<CompressPDF />} />
          <Route path="/split" element={<SplitPDF />} />
          <Route path="/rotate" element={<RotatePdf />} />
          <Route path="/protect" element={<ProtectPdf />} />
          <Route path="/image-to-pdf" element={<ImageToPdf />} />
          <Route path="/reorder" element={<ReorderPdf />} />
          <Route path="/add-blank-page" element={<AddBlankPage />} />
          <Route path="/add-image" element={<Addimage />} />
          <Route path="/html" element={<PdfTohtml />} />
          <Route path="/add" element={<Addpagenumber />} />
          <Route path="/remove" element={<RemovePage />} />
          <Route path="/pdf" element={<PdfToDocs />} />
          <Route path="/add-sign" element={<AddSign />} />

          <Route path="/download" element={<Downloadpreview />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/htmldownload" element={<DownloadPage />} />
          <Route path="/add-download" element={<AddSuccess />} />
          <Route path="/Removedownload" element={<Removedownlad />} />

          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="terms-and-condition" element={<TermCondition />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
