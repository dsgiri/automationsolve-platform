import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { SolutionModal } from './components/SolutionModal';
import { Home } from './pages/Home';
import { Terms } from './pages/Terms';
import { Privacy } from './pages/Privacy';
import { ComplianceShield } from './pages/ComplianceShield';
import { InsightsPump } from './pages/InsightsPump';
import { FaultDetection } from './pages/FaultDetection';
import { SensorRangeChecker } from './pages/SensorRangeChecker';
import { RemoteWaterMonitoring } from './pages/RemoteWaterMonitoring';
import { solutionsData } from './data';
import { Solution } from './types';

export default function App() {
  const [selectedSolution, setSelectedSolution] = useState<Solution | null>(null);

  const handleOpenModal = (id: string) => {
    const solution = solutionsData[id];
    if (solution) {
      setSelectedSolution(solution);
    }
  };

  const handleCloseModal = () => {
    setSelectedSolution(null);
  };

  return (
    <BrowserRouter>
      <div className="w-full flex flex-col min-h-screen">
        <Navigation onLoginClick={() => handleOpenModal('sitesentinel')} />
        
        <Routes>
          <Route path="/" element={<Home onOpenModal={handleOpenModal} />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/compliance-shield" element={<ComplianceShield />} />
          <Route path="/insights/well-pump-short-cycling" element={<InsightsPump />} />
          <Route path="/fault-detection" element={<FaultDetection />} />
          <Route path="/sensor-range-checker" element={<SensorRangeChecker />} />
          <Route path="/remote-water-monitoring" element={<RemoteWaterMonitoring onOpenModal={handleOpenModal} />} />
        </Routes>

        <Footer />

        <SolutionModal 
          solution={selectedSolution} 
          isOpen={selectedSolution !== null} 
          onClose={handleCloseModal} 
        />
      </div>
    </BrowserRouter>
  );
}
