import { useState, useEffect } from 'react';

const DASHBOARDS = [
  {
    id: "PUMP_ALPHA",
    logs: [
      { text: "> Connecting to remote pump...", classes: "opacity-60" },
      { text: "> Data stream secured. Receiving metrics.", classes: "opacity-80" },
      { text: "> STATUS: ACTIVE", classes: "text-white mt-4" }
    ],
    metrics: [
      { label: "Flow Rate (GPM)", value: "3,842", color: "text-orange-500" },
      { label: "Pressure (PSI)", value: "115.4", color: "text-white" },
      { label: "Vibration", value: "1.2%", color: "text-white" },
      { label: "Status", value: "NOMINAL", color: "text-green-500", animate: true }
    ],
    graphType: "pulse"
  },
  {
    id: "BARN_CLIMATE_02",
    logs: [
      { text: "> Checking remote sensors...", classes: "opacity-60" },
      { text: "> Warning: Sensor node 4 signal weak. Retrying...", classes: "opacity-80" },
      { text: "> CLIMATE MATRIX CONNECTED", classes: "text-white mt-4" }
    ],
    metrics: [
      { label: "Internal Temp (°C)", value: "38.4", color: "text-orange-500" },
      { label: "Outside Temp (°C)", value: "24.1", color: "text-white" },
      { label: "Humidity (%)", value: "62.0", color: "text-white" },
      { label: "Status", value: "ELEVATED", color: "text-yellow-500", animate: true }
    ],
    graphType: "stepped"
  },
  {
    id: "MAIN_POWER_GRID",
    logs: [
      { text: "> Power grid synced.", classes: "opacity-60" },
      { text: "> Scanning power lines for issues...", classes: "opacity-80" },
      { text: "> LOAD BALANCED ACROSS SYSTEM", classes: "text-white mt-4" }
    ],
    metrics: [
      { label: "Current Use (kW)", value: "482.5", color: "text-orange-500" },
      { label: "Peak Use (kW)", value: "512.0", color: "text-white" },
      { label: "Grid Freq (Hz)", value: "59.9", color: "text-white" },
      { label: "Status", value: "LOCKED", color: "text-green-500", animate: true }
    ],
    graphType: "bars"
  }
];

function renderGraph(type: string) {
  if (type === 'pulse') {
    return (
      <svg viewBox="0 0 100 40" className="w-full h-full stroke-orange-500 fill-none" preserveAspectRatio="none">
        <path d="M0,20 Q10,10 20,20 T40,20 T60,20 T80,20 T100,20" strokeWidth="1" className="opacity-50" />
        <path d="M0,20 L10,20 L15,10 L25,30 L30,20 L100,20" strokeWidth="1.5" className="animate-[pulse_2s_ease-in-out_infinite]" />
      </svg>
    );
  } else if (type === 'stepped') {
    return (
      <svg viewBox="0 0 100 40" className="w-full h-full stroke-yellow-500 fill-none" preserveAspectRatio="none">
        <path d="M0,35 L10,35 L10,25 L25,25 L25,15 L45,15 L45,28 L60,28 L60,10 L80,10 L80,20 L100,20" strokeWidth="1.5" className="opacity-80" />
        <path d="M0,35 L10,35 L10,25 L25,25 L25,15 L45,15 L45,28 L60,28 L60,10 L80,10 L80,20 L100,20" strokeWidth="3" className="opacity-20 translate-y-1" />
      </svg>
    );
  } else if (type === 'bars') {
    return (
      <svg viewBox="0 0 100 40" className="w-full h-full stroke-orange-500 fill-none" preserveAspectRatio="none">
        <path d="M5,40 L5,25 M15,40 L15,10 M25,40 L25,30 M35,40 L35,15 M45,40 L45,20 M55,40 L55,5 M65,40 L65,25 M75,40 L75,10 M85,40 L85,15 M95,40 L95,20" strokeWidth="3" className="opacity-80" strokeLinecap="square" />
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
    <header className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-20 md:pt-24 md:pb-32 w-full border-b border-neutral-900 relative">
      <div className="absolute top-0 right-8 w-px h-full bg-neutral-900/50 hidden md:block"></div>
      <div className="absolute top-0 right-32 w-px h-full bg-neutral-900/50 hidden lg:block"></div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-orange-500/10 border border-orange-500/30 text-orange-500 font-mono text-xs font-bold mb-8 uppercase tracking-widest">
            <div className="w-2 h-2 bg-orange-500 animate-pulse"></div>
            STATUS // SYSTEM ACTIVE
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black mb-6 md:mb-8 leading-[1.1] tracking-tighter text-white uppercase">
            Infrastructure <br className="hidden sm:block" />
            <span className="text-orange-500">Control.</span>
          </h1>
          
          <p className="text-base md:text-lg lg:text-xl text-neutral-400 font-mono max-w-2xl mb-8 md:mb-12 leading-relaxed">
            {'>'} Industrial-grade reliability for rural and homestead operations. 
            <br className="hidden md:block" />
            {'>'} Monitor critical hardware non-invasively. 
            <br className="hidden md:block" />
            {'>'} Zero complex wiring. Absolute command.
          </p>
          
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6 font-mono font-bold uppercase text-sm">
            <a href="#suite" className="bg-orange-500 text-black border-2 border-orange-500 px-6 py-3 md:px-8 md:py-4 hover:bg-transparent hover:text-orange-500 transition-all shadow-[4px_4px_0_0_rgba(249,115,22,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] text-center w-full sm:w-auto">
              [ View Hardware Kits ]
            </a>
            <button className="bg-transparent text-white border-2 border-neutral-700 hover:border-white px-6 py-3 md:px-8 md:py-4 transition-all text-center w-full sm:w-auto">
              Learn More
            </button>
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
    </header>
  );
}
