import React from 'react';
import { Waves, ArrowRight, Shield, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SolutionCard } from '../components/SolutionCard';
import { solutionsData } from '../data';

export function RemoteWaterMonitoring({ onOpenModal }: { onOpenModal: (id: string) => void }) {
  const waterKits = [solutionsData.flowwatch, solutionsData.leakspot, solutionsData.sitesentinel];

  return (
    <main className="flex-1 w-full bg-[#050505] text-[#ffffff] font-sans">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-20 md:pt-24 md:pb-24 w-full border-b border-neutral-900 relative">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-blue-500/10 border border-blue-500/30 text-blue-500 font-mono text-xs font-bold mb-8 uppercase tracking-widest">
              <div className="w-2 h-2 bg-blue-500 animate-pulse"></div>
              FIELD GUIDE / WATER
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-[1.1] tracking-tighter text-white uppercase text-left">
              Remote Water Monitoring for Farms and Ranches.
            </h1>
            
            <p className="text-base md:text-lg lg:text-xl text-neutral-400 font-sans mb-8 md:mb-12 leading-relaxed text-left">
              Never let a trough run dry again. Monitor tank levels, detect broken float valves, and ensure your livestock has reliable water access without driving miles to check.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 font-mono font-bold uppercase text-sm">
              <a href="#kits" className="px-8 py-4 bg-orange-500 text-black border-2 border-orange-500 hover:bg-transparent hover:text-orange-500 transition-all text-center shadow-[4px_4px_0_0_rgba(249,115,22,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]">
                [ View Water Kits ]
              </a>
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0 relative">
             <div className="bg-[#0a0a0a] border border-neutral-800 p-6 md:p-8 relative shadow-2xl">
                <div className="flex justify-between items-center mb-6 border-b border-neutral-800 pb-4">
                  <div className="font-mono text-xs text-neutral-500 uppercase tracking-widest flex items-center gap-2">
                    <Waves className="w-4 h-4 text-blue-500" />
                    North Pasture Tank
                  </div>
                  <div className="px-2 py-1 bg-green-500/20 text-green-500 font-mono text-[10px] uppercase font-bold">
                    ONLINE
                  </div>
                </div>
                
                <div className="flex flex-col gap-6">
                  <div>
                    <div className="font-mono text-[10px] text-neutral-500 uppercase mb-1">Current Level</div>
                    <div className="flex items-end gap-3">
                      <div className="text-5xl font-black text-white">82<span className="text-2xl text-neutral-500">%</span></div>
                      <div className="text-sm font-mono text-blue-500 pb-1 uppercase">Filling (0.5 GPM)</div>
                    </div>
                  </div>
                  
                  <div className="h-12 w-full bg-neutral-900 border border-neutral-800 relative">
                     <div className="absolute top-0 left-0 bottom-0 bg-blue-500/20 border-r border-blue-500" style={{ width: '82%' }}>
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSJ0cmFuc3BhcmVudCI+PC9yZWN0Pgo8cGF0aCBkPSJNMCAwTDIgMloiIHN0cm9rZT0icmdiYSg1OSwgMTMwLCAyNDYsIDAuNSkiIHN0cm9rZS13aWR0aD0iMSI+PC9wYXRoPgo8L3N2Zz4=')] opacity-50"></div>
                     </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-800">
                    <div>
                       <div className="font-mono text-[10px] text-neutral-500 uppercase mb-1">Last sync</div>
                       <div className="font-mono text-xs text-white">2 min ago</div>
                    </div>
                    <div>
                       <div className="font-mono text-[10px] text-neutral-500 uppercase mb-1">Alert threshold</div>
                       <div className="font-mono text-xs text-white">&lt; 30%</div>
                    </div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Why it Matters */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 w-full border-b border-neutral-900">
        <div className="max-w-3xl mb-12">
          <h2 className="text-3xl md:text-5xl font-black mb-6 text-white uppercase tracking-tighter">Water is the lifeline.</h2>
          <p className="text-neutral-400 font-sans text-lg leading-relaxed">
            For livestock operators and remote property managers, nothing causes more anxiety than a failed water source. A broken float valve can drain thousands of gallons, while a failed pump or empty tank can jeopardize animal health within hours.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-[#0a0a0a] border border-neutral-800 p-6">
              <Shield className="w-8 h-8 text-blue-500 mb-4" />
              <h3 className="font-bold text-white text-lg mb-2">Eliminate Drive-Outs</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">Stop wasting time and fuel physically checking remote tanks every day. Know exactly which tanks need attention from your phone.</p>
           </div>
           <div className="bg-[#0a0a0a] border border-neutral-800 p-6">
              <CheckCircle2 className="w-8 h-8 text-blue-500 mb-4" />
              <h3 className="font-bold text-white text-lg mb-2">Detect Leaks Early</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">Identify unusual drop rates in tank levels that indicate a broken pipe or stuck float valve before the well runs dry.</p>
           </div>
           <div className="bg-[#0a0a0a] border border-neutral-800 p-6">
              <Waves className="w-8 h-8 text-blue-500 mb-4" />
              <h3 className="font-bold text-white text-lg mb-2">Prevent Freeze-Ups</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">Monitor water temperature alongside levels to ensure stock tanks haven't frozen over during extreme cold snaps.</p>
           </div>
        </div>
      </section>

      {/* Recommended Kits */}
      <section id="kits" className="max-w-7xl mx-auto px-4 md:px-8 py-16 md:py-24 w-full">
        <div className="mb-12 border-l-4 border-blue-500 pl-4 md:pl-6">
          <h2 className="text-3xl md:text-4xl font-black mb-4 text-white uppercase tracking-tighter">Recommended Hardware.</h2>
          <p className="text-neutral-400 font-sans text-lg max-w-2xl">
            Industrial-grade, cellular-enabled kits designed specifically for remote water monitoring.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {waterKits.map((solution) => (
            <SolutionCard 
              key={solution.id} 
              solution={solution} 
              onClick={onOpenModal} 
            />
          ))}
        </div>
      </section>
      
      {/* Internal Links SEO Strip */}
      <section className="bg-[#0a0a0a] border-t border-neutral-900 py-12 md:py-16 w-full">
        <div className="max-w-7xl mx-auto px-4 md:px-8 text-center">
           <h3 className="text-neutral-300 font-mono text-sm uppercase tracking-widest mb-6">Explore more monitoring solutions</h3>
           <div className="flex flex-wrap justify-center gap-4 text-sm font-mono uppercase tracking-wider text-neutral-500">
             <span className="text-orange-500 font-bold">Water Monitoring</span>
             <span>/</span>
             <Link to="/" className="hover:text-white transition-colors">Pump Monitoring</Link>
             <span>/</span>
             <Link to="/" className="hover:text-white transition-colors">Freeze Alerts</Link>
             <span>/</span>
             <Link to="/" className="hover:text-white transition-colors">Electric Fence</Link>
             <span>/</span>
             <Link to="/" className="hover:text-white transition-colors">Leak Detection</Link>
           </div>
        </div>
      </section>
    </main>
  );
}
