import { Routes, Route, useLocation } from 'react-router-dom';
import { FlowProvider } from './context/FlowContext';
import { ToastProvider } from './context/ToastContext';
import ToastContainer from './components/common/ToastContainer';
import { AnimatePresence } from 'framer-motion';
import HomePage from './pages/HomePage';
import TemplateGalleryPage from './pages/TemplateGalleryPage';
import BuilderPage from './pages/BuilderPage';
import ROICalculatorPage from './pages/ROICalculatorPage';

export default function App() {
  const location = useLocation();

  return (
    <FlowProvider>
      <ToastProvider>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/templates" element={<TemplateGalleryPage />} />
            <Route path="/builder" element={<BuilderPage />} />
            <Route path="/roi-calculator" element={<ROICalculatorPage />} />
          </Routes>
        </AnimatePresence>
        <ToastContainer />
      </ToastProvider>
    </FlowProvider>
  );
}
