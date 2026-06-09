export function Hero() {
  return (
    <header className="max-w-7xl mx-auto px-6 md:px-8 pt-20 pb-28 text-left w-full">
      <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-semibold mb-6 tracking-wide uppercase">
        <span>⚡ Low-Touch DIY Asset Monitoring</span>
      </div>
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 leading-tight tracking-tight text-white">
        Infrastructure<br />
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-slate-400">Intelligent.</span>
      </h1>
      <p className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed">
        Industrial-grade reliability for rural, farm, and homestead operations. Monitor your critical infrastructure non-invasively—no complex wiring, no downtime, total peace of mind.
      </p>
      <div className="flex flex-wrap gap-4">
        <a href="#suite" className="bg-blue-600 px-8 py-4 rounded-xl font-bold text-lg hover:bg-blue-500 transition-all duration-200 text-center w-full sm:w-auto text-white">
          Explore the 10 Solutions
        </a>
        <button className="border border-slate-800 bg-slate-900/50 hover:bg-slate-900 px-8 py-4 rounded-xl font-bold text-lg hover:border-slate-700 transition-all duration-200 text-center w-full sm:w-auto text-white">
          View Portfolio
        </button>
      </div>
    </header>
  );
}
