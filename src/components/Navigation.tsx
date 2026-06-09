interface NavigationProps {
  onLoginClick: () => void;
}

export function Navigation({ onLoginClick }: NavigationProps) {
  return (
    <nav className="flex justify-between items-center px-6 md:px-8 py-6 max-w-7xl mx-auto border-b border-slate-900 w-full">
      <div className="text-2xl font-bold tracking-tight text-white hover:opacity-90 transition-opacity">
        AUTOMATIONSOLVE
      </div>
      <div className="flex items-center space-x-6 md:space-x-8 font-medium text-slate-400 text-sm md:text-base">
        <a href="#" className="hover:text-white transition-colors">Professional</a>
        <a href="https://solve.ruralutilitycost.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors hidden sm:block">DIY Kits</a>
        <button 
          onClick={onLoginClick} 
          className="px-5 py-2 bg-white text-slate-950 rounded-full font-bold hover:bg-slate-200 transition-all text-sm shadow-lg"
        >
          Portal Login
        </button>
      </div>
    </nav>
  );
}
