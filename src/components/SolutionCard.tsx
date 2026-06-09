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
      className={`p-8 bg-slate-950 border border-slate-800 rounded-2xl glow-effect hover:border-blue-500/40 hover:bg-slate-900/30 cursor-pointer transition-all duration-300 group ${isHub ? 'md:col-span-2 lg:col-span-3 flex flex-col md:flex-row items-start md:items-center justify-between gap-6' : 'flex flex-col justify-between'}`}
    >
      <div className={isHub ? "max-w-2xl" : ""}>
        <div className="flex items-center justify-between mb-6">
          <div className={isHub ? "flex items-center gap-4 mb-4" : "flex items-center justify-between w-full"}>
            <span className="text-3xl p-3 bg-blue-500/10 rounded-xl">{solution.icon}</span>
            <span className="text-xs font-bold tracking-widest text-blue-500 uppercase">{solution.category}</span>
          </div>
        </div>
        <h3 className={`${isHub ? 'text-2xl font-black mb-2' : 'text-xl font-bold mb-3'} text-white group-hover:text-blue-400 transition-colors`}>
          {solution.title}
        </h3>
        <p className={`text-slate-400 text-sm leading-relaxed object-fill ${isHub ? '' : 'mb-6'}`}>
          {solution.description}
        </p>
      </div>
      
      {isHub ? (
        <button className="px-6 py-4 bg-blue-600 text-white rounded-xl font-bold text-sm hover:bg-blue-500 transition-all whitespace-nowrap self-stretch md:self-auto text-center shrink-0">
          Enter Dashboard Config →
        </button>
      ) : (
        <span className="text-xs font-bold tracking-wider text-slate-400 group-hover:text-white uppercase inline-flex items-center gap-1 mt-auto">
          Details & Installation <span className="group-hover:translate-x-1 transition-transform">→</span>
        </span>
      )}
    </div>
  );
}
