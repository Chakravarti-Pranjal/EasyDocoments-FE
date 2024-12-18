import React from "react";
import {
  BrowserRouter,
  Outlet,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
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
import SuccessPage from "./pages/Success";
import DownloadPage from "./pages/Downloadhtml";
import Addpagenumber from "./pages/Addpagenumber";
import AddSuccess from "./pages/Addsuccess";
import ProtectPdf from "./pages/ProtectPdf";
import RemovePage from "./pages/RemovePage";
import Removedownlad from "./pages/Removedownlad";
import AddSign from "./pages/AddSign";
import Home from "./pages/Home";
import { analytics, logEvent } from "./Firebase";
import { useEffect } from "react";
import PreviewDoc from "./pages/PreviewDoc";
import PdfReader from "./pages/PdfReader";
import ErrorPage from "./pages/ErrorPage";
import PdfTohtml from "./pages/PdfTohtml";
import Htmltopdf from "./pages/Htmltopdf";
import PdfToDocs from "./pages/PdfTodoc";
import FillAndSign from "./pages/Fill & sign/FillAndSign";
import DownloadForm from "./pages/Fill & sign/DownloadForm";

const useTrackPageViews = () => {
  const location = useLocation();

  useEffect(() => {
    logEvent(analytics, "page_view", {
      page_path: location.pathname,
      page_title: document.title,
    });
  }, [location]);
};

const Layout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <PageViewsTracker />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/read" element={<PdfReader />} />
          <Route path="/read" element={<PdfReader />} />
          <Route path="/merge" element={<MergePDF />} />
          <Route path="/compress" element={<CompressPDF />} />
          <Route path="/split" element={<SplitPDF />} />
          <Route path="/rotate" element={<RotatePdf />} />
          <Route path="/protect" element={<ProtectPdf />} />
          <Route path="/image-to-pdf" element={<ImageToPdf />} />
          <Route path="/reorder" element={<ReorderPdf />} />
          <Route path="/add-blank-page" element={<AddBlankPage />} />
          <Route path="/add-image" element={<Addimage />} />
          <Route path="/add" element={<Addpagenumber />} />
          <Route path="/remove" element={<RemovePage />} />
          <Route path="/add-sign" element={<AddSign />} />
          <Route path="/previewdocument" element={<PreviewDoc />} />
          <Route path="/download" element={<Downloadpreview />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="/htmldownload" element={<DownloadPage />} />
          <Route path="/add-download" element={<AddSuccess />} />
          <Route path="/Removedownload" element={<Removedownlad />} />
          <Route path="/privacy-policy" element={<Privacy />} />
          <Route path="terms-and-condition" element={<TermCondition />} />
          <Route path="/html" element={<PdfTohtml />} />
          <Route path="/htmlpdf" element={<Htmltopdf />} />
          <Route path="/pdf" element={<PdfToDocs />} />
          <Route path="/fill-&-sign" element={<FillAndSign />} />
          <Route path="/download-form" element={<DownloadForm />} />
        </Route>
        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  );
};

const PageViewsTracker = () => {
  useTrackPageViews();
  return null;
};

export default App;
