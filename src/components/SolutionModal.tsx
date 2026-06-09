import { Solution } from '../types';

interface SolutionModalProps {
  solution: Solution | null;
  isOpen: boolean;
  onClose: () => void;
}

export function SolutionModal({ solution, isOpen, onClose }: SolutionModalProps) {
  if (!isOpen || !solution) return null;

  return (
    <div 
      className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 md:p-6 transition-all duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-y-auto transform transition-all duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-slate-900/90 backdrop-blur-sm border-b border-slate-800 px-6 py-4 flex justify-between items-center z-10">
          <div className="flex items-center gap-3">
            <span className="text-2xl p-2 bg-blue-500/10 rounded-lg">{solution.icon}</span>
            <div>
              <h4 className="text-xl font-bold text-white">{solution.title}</h4>
              <p className="text-xs text-blue-500 uppercase tracking-widest font-semibold">{solution.category}</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-2 text-slate-400 hover:text-white bg-slate-950/50 hover:bg-slate-800 rounded-full transition-all"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h5 className="text-slate-300 font-bold text-xs uppercase tracking-widest mb-2">The Mission</h5>
              <p className="text-slate-400 text-sm leading-relaxed">{solution.description}</p>
            </div>

            <div className="bg-slate-950/50 border border-slate-800 p-5 rounded-2xl">
              <h5 className="text-white font-bold text-sm mb-3">📦 Hardware Included:</h5>
              <ul className="space-y-2 text-slate-400 text-sm">
                {solution.hardware.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-500">✔</span> <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-950/50 border border-slate-800 p-5 rounded-2xl">
              <h5 className="text-white font-bold text-sm mb-3">📱 Software Features:</h5>
              <ul className="space-y-2 text-slate-400 text-sm">
                {solution.software.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-blue-400">⚙</span> <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-blue-950/20 border border-blue-500/15 p-6 rounded-2xl">
              <h5 className="text-blue-400 font-bold text-sm mb-3">🛠️ 15-Minute DIY Install Steps:</h5>
              <ol className="space-y-3 text-slate-300 text-sm list-decimal list-inside">
                {solution.install.map((item, idx) => (
                  <li key={idx} className="pl-2 py-1"><span>{item}</span></li>
                ))}
              </ol>
            </div>

            <div className="bg-slate-950/50 border border-slate-800 p-6 rounded-2xl flex flex-col justify-between h-auto">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <span className="text-slate-500 text-xs uppercase tracking-widest">Pricing Structure</span>
                  <div className="text-2xl font-black text-white">{solution.price}</div>
                </div>
                <span className="px-3 py-1 bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-semibold rounded-full uppercase text-center ml-2">Compliance Shield Included</span>
              </div>
              <p className="text-xs text-slate-500 mb-6">Includes cellular coverage baseline, automatic firmware optimizations, and offline support buffers.</p>
              <a href="https://solve.ruralutilitycost.com" target="_blank" rel="noopener noreferrer" className="w-full text-center bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-xl transition-all shadow-lg text-sm block">
                Configure This DIY Kit
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
