import React from 'react';
import { Solution } from '../types';
import { ArrowRight } from 'lucide-react';

interface SolutionCardProps {
  key?: React.Key;
  solution: Solution;
  onClick: (id: string) => void;
}

export function SolutionCard({ solution, onClick }: SolutionCardProps) {
  const isHub = solution.id === 'sitesentinel';

  const getTags = (id: string) => {
    switch (id) {
      case 'pulseguard': return ['Pump Health', '24/7 Alerts', 'DIY'];
      case 'flowwatch': return ['Water Levels', 'Long-Range', 'DIY'];
      case 'gatelog': return ['NFC Tech', 'No Power Req', 'Durable'];
      case 'tempshield': return ['Climate', 'Multi-Sensor', 'Alerts'];
      case 'fencelink': return ['High Voltage', 'Ground Faults', 'DIY'];
      case 'leakspot': return ['Flow Rate', 'Solar Powered', 'Non-Invasive'];
      case 'energysentry': return ['Power Draw', 'Cost Tracking', 'Panel Mount'];
      case 'humidguard': return ['Deep Probe', 'Spoilage Risk', 'Wireless'];
      case 'pumplogic': return ['Vibration', 'Motor Heat', 'Diagnostics'];
      case 'sitesentinel': return ['Master Hub', 'Rule Engine', 'Live Map'];
      default: return ['Remote Site', '24/7 Alerts', 'DIY'];
    }
  };

  const tags = getTags(solution.id);
  const categoryName = solution.category.includes('/') ? solution.category.split('/')[1].trim() : solution.category;

  return (
    <div 
      onClick={() => onClick(solution.id)} 
      className={`p-1 bg-[#0a0a0a] border border-neutral-800 hardware-panel cursor-pointer group hover:border-orange-500/50 transition-colors ${isHub ? 'md:col-span-2 lg:col-span-3' : ''}`}
    >
      <div className={`p-5 md:p-6 bg-[#050505] h-full flex flex-col justify-between ${isHub ? 'md:flex-row gap-6 md:gap-8 items-start' : ''}`}>
        <div className={isHub ? "max-w-3xl" : "w-full"}>
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-neutral-900">
            <div className="flex items-center gap-3">
              <span className="text-xl opacity-80 group-hover:opacity-100 transition-opacity grayscale group-hover:grayscale-0">{solution.icon}</span>
              <span className="text-[10px] font-mono font-bold tracking-widest text-neutral-500 group-hover:text-orange-500 transition-colors uppercase">{categoryName}</span>
            </div>
            {!isHub && (
              <div className="w-1.5 h-1.5 rounded-full bg-neutral-800 group-hover:bg-orange-500 transition-colors shadow-[0_0_0_0_rgba(249,115,22,0)] group-hover:shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
            )}
          </div>
          
          <h3 className={`${isHub ? 'text-3xl' : 'text-2xl'} font-black tracking-tighter uppercase mb-3 text-white transition-colors flex items-center gap-2`}>
            {solution.title}
          </h3>
          
          <p className={`text-neutral-400 font-sans text-sm leading-relaxed mb-6 ${isHub ? '' : 'line-clamp-3'}`}>
            {solution.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {tags.map(tag => (
              <span key={tag} className="px-2 py-1 border border-neutral-800 text-neutral-400 font-mono text-[9px] uppercase tracking-wider bg-neutral-900/50 group-hover:border-neutral-700 transition-colors">
                {tag}
              </span>
            ))}
          </div>
        </div>
        
        {isHub ? (
          <button className="px-8 py-4 font-mono uppercase tracking-widest bg-orange-500 text-black border-2 border-orange-500 font-bold text-sm hover:bg-transparent hover:text-orange-500 transition-all self-stretch md:self-auto text-center shrink-0 mt-auto md:mt-0 shadow-[4px_4px_0_0_rgba(249,115,22,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]">
            [ View Hub Specs ]
          </button>
        ) : (
          <div className="mt-auto pt-4 border-t border-neutral-900 flex justify-between items-center w-full group-hover:border-neutral-700 transition-colors">
            <span className="text-xs font-mono font-bold tracking-widest text-neutral-500 group-hover:text-orange-500 uppercase flex items-center transition-colors">
              View Details
            </span>
            <ArrowRight className="w-4 h-4 text-neutral-600 group-hover:text-orange-500 group-hover:translate-x-1 transition-all" />
          </div>
        )}
      </div>
    </div>
  );
}
