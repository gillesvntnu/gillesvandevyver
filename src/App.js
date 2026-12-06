import React, { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import './App.css';
import Home from './components/pages/Home';
import '@fortawesome/fontawesome-free/css/all.min.css';
// import DataAnalytics from "./components/pages/project_pages/DataAnalytics";
// import FindingHearts from "./components/pages/project_pages/FindingHearts";
import RobustComputerVision from "./components/pages/project_pages/RobustComputerVision";
import ImageQuality from "./components/pages/project_pages/ImageQuality";
import ImprovingClinicalMeasurements from "./components/pages/project_pages/ImprovingClinicalMeasurements";
// import PatternRecognition from "./components/pages/project_pages/PatternRecognition";
import GenerativeAI from "./components/pages/project_pages/GenerativeAI";
import AgenticAI from "./components/pages/project_pages/AgenticAI";
import InteractiveRag from "./components/pages/project_pages/InteractiveRag";
import YodelrPlayground from "./components/pages/project_pages/YodelrPlayground";
import Caesar from "./components/pages/project_pages/Caesar";
import PdfViewer from './components/viewers/PDFViewer';
import JSXViewer from './components/viewers/JSXViewer';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
      <>
        <HashRouter>
          <ScrollToTop />
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />} />
            {/* <Route path='/projects/data-analytics' element={<DataAnalytics />} /> */}
            {/* <Route path='/projects/finding-hearts' element={<FindingHearts />} /> */}
            <Route path='/projects/robust-computer-vision' element={<RobustComputerVision />} />
            <Route path='/projects/image-quality' element={<ImageQuality />} />
            <Route path='/projects/improving-clinical-measurements' element={<ImprovingClinicalMeasurements />} />
            {/* <Route path='/projects/pattern-recognition' element={<PatternRecognition />} /> */}
            <Route path='/projects/generative-ai' element={<GenerativeAI />} />
            <Route path='/projects/agentic-ai' element={<AgenticAI />} />
            <Route path='/projects/browser-native-rag-system' element={<InteractiveRag />} />
            {/* The page has been renamed twice: it lived at /ask-my-research while it
                indexed my own papers, then at /ask-a-bike-question. Both links have been
                shared, so both old paths point at the same component and keep working;
                a redirect would only add a bounce. */}
            <Route path='/projects/ask-a-bike-question' element={<InteractiveRag />} />
            <Route path='/projects/ask-my-research' element={<InteractiveRag />} />
            <Route path='/projects/yodelr' element={<YodelrPlayground />} />
            {/* 'ceasar' is the shared link; 'caesar' is the correct spelling, so both work. */}
            <Route path='/projects/ceasar' element={<Caesar />} />
            <Route path='/projects/caesar' element={<Caesar />} />
            <Route path="/recommendation-pdf" element={<PdfViewer />} />
            <Route path="/recommendation" element={
              <JSXViewer/>
            } />

          </Routes>
        </HashRouter>
      </>
  );
}

export default App;