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
      className="fixed inset-0 bg-[#050505]/90 backdrop-blur-sm z-50 flex items-center justify-center p-4 md:p-6 transition-all duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-[#0a0a0a] border-2 border-orange-500 w-full max-w-5xl max-h-[90vh] shadow-[8px_8px_0_0_rgba(249,115,22,0.2)] overflow-y-auto transform transition-all duration-300 scale-100"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-[#0a0a0a] border-b-2 border-neutral-900 px-6 py-5 flex justify-between items-center z-10">
          <div className="flex items-center gap-4">
            <span className="text-2xl p-2 bg-neutral-900 border border-neutral-800">{solution.icon}</span>
            <div>
              <h4 className="text-2xl font-black tracking-tighter uppercase text-white leading-none">{solution.title}</h4>
              <p className="text-xs font-mono text-orange-500 uppercase tracking-widest font-bold mt-1">{solution.category}</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-3 font-mono text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 hover:border-orange-500 transition-all uppercase text-xs font-bold flex items-center gap-2 focus:outline-none focus:ring-0"
          >
            [ CLOSE ]
          </button>
        </div>

        <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <div className="space-y-8">
            <div>
              <h5 className="text-white font-mono font-bold text-xs uppercase tracking-widest mb-3 pb-2 border-b border-neutral-800">Overview</h5>
              <p className="text-neutral-400 font-mono text-sm leading-relaxed">{solution.description}</p>
            </div>

            <div className="bg-neutral-900/50 border border-neutral-800 p-6">
              <h5 className="text-orange-500 font-mono font-bold text-xs uppercase tracking-widest mb-4">Included Hardware:</h5>
              <ul className="space-y-3 font-mono text-neutral-300 text-xs shadow-none">
                {solution.hardware.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-orange-500 shrink-0">{'>>'}</span> <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-neutral-900/50 border border-neutral-800 p-6">
              <h5 className="text-orange-500 font-mono font-bold text-xs uppercase tracking-widest mb-4">Dashboard Features:</h5>
              <ul className="space-y-3 font-mono text-neutral-300 text-xs shadow-none">
                {solution.software.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-neutral-500 shrink-0">{'//'}</span> <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-orange-500/5 border border-orange-500/20 p-6">
              <h5 className="text-orange-500 font-mono font-bold text-xs uppercase tracking-widest mb-4">15-Minute DIY Install:</h5>
              <ul className="space-y-4 font-mono text-neutral-300 text-xs list-inside">
                {solution.install.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="text-orange-500 font-bold">[{idx + 1}]</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-black border border-neutral-800 p-8 flex flex-col justify-between h-auto mt-8">
              <div className="flex justify-between items-start mb-6 pb-6 border-b border-neutral-900">
                <div>
                  <span className="text-neutral-500 font-mono text-xs uppercase tracking-widest block mb-2">Pricing</span>
                  <div className="text-3xl font-black tracking-tighter text-white">{solution.price}</div>
                </div>
                <span className="px-3 py-1 bg-green-500/10 border border-green-500/30 text-green-500 font-mono text-[10px] font-bold uppercase tracking-wider ml-4 text-right">
                  Compliance Shield<br/>Included
                </span>
              </div>
              <p className="text-xs font-mono text-neutral-500 mb-8 leading-relaxed">
                {'>'} Cellular coverage baseline injected.<br/>
                {'>'} Auto-firmware optimizations active.<br/>
                {'>'} Offline robust buffering included.
              </p>
              <a href="https://solve.ruralutilitycost.com" target="_blank" rel="noopener noreferrer" className="w-full text-center bg-white hover:bg-neutral-200 text-black font-bold uppercase tracking-widest font-mono py-4 px-6 transition-all block">
                [ GET THIS KIT ]
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
