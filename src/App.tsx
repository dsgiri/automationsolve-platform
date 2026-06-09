import { useState } from 'react';
import { Hero } from './components/Hero';
import { Navigation } from './components/Navigation';
import { SolutionCard } from './components/SolutionCard';
import { SolutionModal } from './components/SolutionModal';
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
    <div className="w-full">
      <Navigation onLoginClick={() => handleOpenModal('sitesentinel')} />
      <main>
        <Hero />
        
        <section id="suite" className="max-w-7xl mx-auto px-6 md:px-8 py-20 bg-slate-900/40 border border-slate-900 rounded-3xl mb-24 w-full">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-4 text-white hover:opacity-100">The A+ Suite</h2>
            <p className="text-slate-400 text-base md:text-lg">
              Ten modular, plug-and-play kits engineered for zero-configuration setup. Click any card below to view custom specifications, pricing, and step-by-step DIY installation guidelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {Object.values(solutionsData).map((solution) => (
              <SolutionCard 
                key={solution.id} 
                solution={solution} 
                onClick={handleOpenModal} 
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="max-w-7xl mx-auto px-8 py-20 text-center text-slate-600 border-t border-slate-900 w-full mt-auto">
        <p>&copy; 2026 AutomationSolve. All rights reserved.</p>
      </footer>

      <SolutionModal 
        solution={selectedSolution} 
        isOpen={selectedSolution !== null} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}
