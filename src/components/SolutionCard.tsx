import { Solution } from '../types';

interface SolutionCardProps {
  solution: Solution;
  onClick: (id: string) => void;
}

export function SolutionCard({ solution, onClick }: SolutionCardProps) {
  const isHub = solution.id === 'sitesentinel';

  return (
    <div 
      onClick={() => onClick(solution.id)} 
      className={`p-6 md:p-8 bg-[#0a0a0a] border border-neutral-800 hardware-panel cursor-pointer group ${isHub ? 'md:col-span-2 lg:col-span-3 flex flex-col md:flex-row items-start justify-between gap-6 md:gap-8' : 'flex flex-col justify-between'}`}
    >
      <div className={isHub ? "max-w-3xl" : "w-full"}>
        <div className="flex items-center justify-between mb-8 border-b border-neutral-800 pb-4">
          <div className="flex items-center gap-4">
            <span className="text-2xl p-2 bg-neutral-900 border border-neutral-800 text-white">{solution.icon}</span>
            <span className="text-xs font-mono font-bold tracking-widest text-orange-500 uppercase">{solution.category}</span>
          </div>
        </div>
        <h3 className={`${isHub ? 'text-3xl' : 'text-2xl'} font-black tracking-tighter uppercase mb-4 text-white group-hover:text-orange-500 transition-colors`}>
          {solution.title}
        </h3>
        <p className={`text-neutral-400 font-mono text-sm leading-relaxed ${isHub ? '' : 'mb-8'}`}>
          {solution.description}
        </p>
      </div>
      
      {isHub ? (
        <button className="px-8 py-4 font-mono uppercase tracking-widest bg-orange-500 text-black border-2 border-orange-500 font-bold text-sm hover:bg-transparent hover:text-orange-500 transition-all self-stretch md:self-auto text-center shrink-0">
          [ Open Dashboard ]
        </button>
      ) : (
        <span className="text-xs font-mono font-bold tracking-widest text-neutral-500 group-hover:text-orange-500 uppercase inline-flex items-center gap-2 mt-auto pt-6 border-t border-transparent group-hover:border-neutral-800 transition-all">
          View Details <span className="group-hover:translate-x-2 transition-transform">→</span>
        </span>
      )}
    </div>
  );
}
