import { useState, useEffect } from 'react';

const DASHBOARDS = [
  {
    id: "Main Water Pump",
    logs: [
      { text: "> Connecting to pump monitor...", classes: "opacity-60" },
      { text: "> Connection secured. Receiving data.", classes: "opacity-80" },
      { text: "> STATUS: ONLINE", classes: "text-white mt-4" }
    ],
    metrics: [
      { label: "Water Flow (GPM)", value: "3,842", color: "text-orange-500" },
      { label: "Water Pressure (PSI)", value: "115.4", color: "text-white" },
      { label: "Motor Health", value: "98%", color: "text-white" },
      { label: "Status", value: "GOOD", color: "text-green-500", animate: true }
    ],
    graphType: "pulse"
  },
  {
    id: "Barn Climate Monitor",
    logs: [
      { text: "> Checking barn sensors...", classes: "opacity-60" },
      { text: "> Sensors reporting normally.", classes: "opacity-80" },
      { text: "> CLIMATE SYSTEM ONLINE", classes: "text-white mt-4" }
    ],
    metrics: [
      { label: "Inside Temp (°F)", value: "72.4", color: "text-orange-500" },
      { label: "Outside Temp (°F)", value: "85.1", color: "text-white" },
      { label: "Humidity (%)", value: "62.0", color: "text-white" },
      { label: "Status", value: "WARM", color: "text-yellow-500", animate: true }
    ],
    graphType: "stepped"
  },
  {
    id: "Main Breaker Panel",
    logs: [
      { text: "> Power monitor connected.", classes: "opacity-60" },
      { text: "> Scanning daily usage...", classes: "opacity-80" },
      { text: "> POWER USAGE NORMAL", classes: "text-white mt-4" }
    ],
    metrics: [
      { label: "Current Draw (kW)", value: "24.5", color: "text-orange-500" },
      { label: "Daily Peak (kW)", value: "32.0", color: "text-white" },
      { label: "Est. Daily Cost", value: "$14.20", color: "text-white" },
      { label: "Status", value: "GOOD", color: "text-green-500", animate: true }
    ],
    graphType: "bars"
  }
];

function renderGraph(type: string) {
  if (type === 'pulse') {
    return (
      <svg viewBox="0 0 100 40" className="w-full h-full stroke-orange-500 fill-none" preserveAspectRatio="none">
        <path d="M0,35 Q20,35 40,20 T70,10 T100,25" strokeWidth="2" className="opacity-90" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M0,35 Q20,35 40,20 T70,10 T100,25" strokeWidth="6" className="opacity-20 animate-pulse" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  } else if (type === 'stepped') {
    return (
      <svg viewBox="0 0 100 40" className="w-full h-full stroke-yellow-500 fill-none" preserveAspectRatio="none">
        <path d="M0,30 L20,30 L20,15 L40,15 L40,25 L60,25 L60,10 L80,10 L80,20 L100,20" strokeWidth="2" className="opacity-90" strokeLinecap="square" strokeLinejoin="miter" />
      </svg>
    );
  } else if (type === 'bars') {
    return (
      <svg viewBox="0 0 100 40" className="w-full h-full stroke-white fill-none" preserveAspectRatio="none">
        <path d="M10,40 L10,25 M30,40 L30,10 M50,40 L50,15 M70,40 L70,5 M90,40 L90,20" strokeWidth="6" className="opacity-100" strokeLinecap="square" />
      </svg>
    );
  }
  return null;
}

export function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((current) => (current + 1) % DASHBOARDS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const activeDash = DASHBOARDS[activeIndex];

  return (
    <header className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-16 md:pt-24 md:pb-24 w-full border-b border-neutral-900 relative">
      <div className="absolute top-0 right-8 w-px h-full bg-neutral-900/50 hidden md:block"></div>
      <div className="absolute top-0 right-32 w-px h-full bg-neutral-900/50 hidden lg:block"></div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center mb-16">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-500 font-mono text-xs font-bold mb-8 uppercase tracking-widest">
            <div className="w-2 h-2 bg-orange-500 animate-pulse"></div>
            SYSTEM ONLINE // READY TO MONITOR
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mb-6 md:mb-8 leading-[1.1] tracking-tighter text-white uppercase text-left">
            Remote monitoring for farms, ranches, and homesteads.
          </h1>
          
          <p className="text-base md:text-lg lg:text-xl text-neutral-400 font-sans max-w-2xl mb-8 md:mb-12 leading-relaxed text-left">
            Monitor pumps, water, power, climate, gates, and remote assets from your phone. Catch problems early, reduce drive-outs, and protect critical infrastructure.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6 font-mono font-bold uppercase text-sm">
            <a href="#suite" className="bg-orange-500 text-black border-2 border-orange-500 px-6 py-3 md:px-8 md:py-4 hover:bg-transparent hover:text-orange-500 transition-all shadow-[4px_4px_0_0_rgba(249,115,22,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] text-center w-full sm:w-auto">
              [ View Hardware Kits ]
            </a>
            <a href="#how-it-works" className="bg-transparent text-white border-2 border-neutral-700 hover:border-white px-6 py-3 md:px-8 md:py-4 transition-all text-center w-full sm:w-auto">
              Learn How It Works
            </a>
          </div>
        </div>

        <div className="w-full lg:col-span-5 relative z-10 pt-16 lg:pt-0 mt-8 lg:mt-0">
          <div className="border border-neutral-800 bg-[#050505] p-4 sm:p-6 md:p-8 font-mono text-[10px] md:text-xs relative shadow-[6px_6px_0_0_rgba(249,115,22,0.1)] md:shadow-[12px_12px_0_0_rgba(249,115,22,0.1)] group min-h-[380px] md:min-h-[440px] flex flex-col">
            {/* Corner Accents */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-orange-500"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-orange-500"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-orange-500"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-orange-500"></div>

            <div className="flex justify-between items-center border-b border-neutral-800 pb-4 mb-6">
              <span className="text-orange-500 font-bold tracking-widest text-[10px] uppercase">
                Live Feed // {activeDash.id}
              </span>
              <div className="flex gap-2 items-center">
                {DASHBOARDS.map((dash, i) => (
                  <button
                    key={dash.id}
                    onClick={() => setActiveIndex(i)}
                    className={`w-2 h-2 border border-orange-500 transition-all focus:outline-none ${
                      i === activeIndex 
                        ? 'bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.6)]' 
                        : 'bg-transparent hover:bg-orange-500/30'
                    }`}
                    aria-label={`View ${dash.id}`}
                  />
                ))}
              </div>
            </div>

            {/* Using key forces React to re-mount the div, giving an instant SCADA "clunk" swap feel */}
            <div key={activeDash.id} className="space-y-3 text-neutral-500 flex-1 flex flex-col">
              <div>
                {activeDash.logs.map((log, i) => (
                  <p key={i} className={log.classes}>{log.text}</p>
                ))}
              </div>
              
              <div className="grid grid-cols-2 gap-x-4 md:gap-x-8 gap-y-4 md:gap-y-6 mt-6 md:mt-8 py-4 md:py-6 border-y border-neutral-800">
                {activeDash.metrics.map((metric, i) => (
                  <div key={i} className="mb-2 md:mb-0">
                    <span className="block opacity-50 mb-1 md:mb-2 uppercase tracking-widest text-[9px] md:text-[10px]">{metric.label}</span>
                    <span className={`text-xl md:text-2xl font-bold tracking-tighter ${metric.color} ${metric.animate ? 'animate-pulse' : ''}`}>{metric.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex-1 relative overflow-hidden bg-neutral-900/30 flex items-center justify-center opacity-80 min-h-[120px]">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
                {renderGraph(activeDash.graphType)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 pt-8 border-t border-neutral-900/50">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></div>
          <span className="text-sm font-mono text-neutral-400 uppercase tracking-wider">DIY Installation</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></div>
          <span className="text-sm font-mono text-neutral-400 uppercase tracking-wider">Cellular/Satellite-Ready</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 bg-neutral-600 rounded-full"></div>
          <span className="text-sm font-mono text-neutral-400 uppercase tracking-wider">Built for Remote Properties</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-pulse shadow-[0_0_8px_rgba(249,115,22,0.6)]"></div>
          <span className="text-sm font-mono text-white font-bold uppercase tracking-wider">Real-Time Alerts</span>
        </div>
      </div>
    </header>
  );
}
