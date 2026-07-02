import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="max-w-7xl mx-auto px-4 md:px-8 py-10 md:py-12 text-neutral-500 border-t border-neutral-900 w-full mt-auto font-mono">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-8">
        <div className="text-xl font-bold tracking-tighter text-neutral-300 uppercase font-sans">
          AUTOMATION.SOLVE.
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold uppercase tracking-widest">
          <Link to="/insights/well-pump-short-cycling" className="hover:text-white transition-colors">[ Field Guide ]</Link>
          <Link to="/fault-detection" className="hover:text-white transition-colors">[ Fault Detection ]</Link>
          <Link to="/sensor-range-checker" className="hover:text-white transition-colors">[ Sensor Range Checker ]</Link>
          <a href="mailto:contact@automationsolve.com" className="hover:text-white transition-colors">[ Contact Us ]</a>
          <Link to="/terms" className="hover:text-white transition-colors">[ Terms ]</Link>
          <Link to="/privacy" className="hover:text-white transition-colors">[ Privacy ]</Link>
          <Link to="/compliance-shield" className="text-orange-500 hover:text-white transition-colors group flex items-center gap-2">
            <span className="w-2 h-2 bg-orange-500 group-hover:bg-white transition-colors"></span> Compliance Shield
          </Link>
        </div>
      </div>
      <div className="text-center md:text-left text-[10px] uppercase tracking-widest text-neutral-600 border-t border-neutral-900 pt-8">
        SYS.LOG &copy; {new Date().getFullYear()} / AUTOMATION.SOLVE. / INDUSTRIAL INTELLIGENCE FOR INFRASTRUCTURE.
      </div>
    </footer>
  );
}
