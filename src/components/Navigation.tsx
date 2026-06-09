import { Link } from 'react-router-dom';

interface NavigationProps {
  onLoginClick: () => void;
}

export function Navigation({ onLoginClick }: NavigationProps) {
  return (
    <nav className="flex justify-between items-center px-4 md:px-8 py-4 md:py-6 max-w-7xl mx-auto border-b border-neutral-900 w-full font-mono uppercase text-xs md:text-sm">
      <Link to="/" className="text-lg md:text-2xl font-bold tracking-tighter text-white hover:text-orange-500 transition-colors font-sans truncate pr-2">
        AUTOMATION.SOLVE.
      </Link>
      <div className="flex items-center space-x-4 md:space-x-8 font-semibold text-neutral-400 shrink-0">
        <a href="#" className="hover:text-white transition-colors hidden sm:block">Professional</a>
        <a href="https://solve.ruralutilitycost.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hidden md:block">DIY Kits</a>
        <a href="mailto:contact@automationsolve.com" className="hover:text-white transition-colors hidden md:block">Contact Us</a>
        <button 
          onClick={onLoginClick} 
          className="px-4 py-2 md:px-6 md:py-2 bg-white text-black border-2 border-white hover:bg-transparent hover:text-white transition-all shadow-[2px_2px_0_0_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
        >
          CLIENT LOGIN
        </button>
      </div>
    </nav>
  );
}
