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
          <Route path="/image-to-pdf" element={<ImageToPdf />} />
          <Route path="/reorder" element={<ReorderPdf />} />
          <Route path="/add-blank-page" element={<AddBlankPage />} />

          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="terms-and-condition" element={<TermCondition />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  );
};

export default App;
