import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  onLoginClick: () => void;
}

export function Navigation({ onLoginClick }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="relative flex justify-between items-center px-4 md:px-8 py-4 md:py-6 max-w-7xl mx-auto border-b border-neutral-900 w-full font-mono uppercase text-xs md:text-sm z-50">
      <Link to="/" className="text-lg md:text-2xl font-bold tracking-tighter text-white hover:text-orange-500 transition-colors font-sans truncate pr-2">
        AUTOMATION.SOLVE.
      </Link>
      
      {/* Desktop Navigation */}
      <div className="hidden md:flex items-center space-x-6 md:space-x-8 font-semibold text-neutral-400 shrink-0">
        <a href="#" className="hover:text-white transition-colors">Professional</a>
        <a href="https://solve.ruralutilitycost.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">DIY Kits</a>
        <a href="mailto:contact@automationsolve.com" className="hover:text-white transition-colors">Contact Us</a>
        <button 
          onClick={onLoginClick} 
          className="px-6 py-2 bg-white text-black border-2 border-white hover:bg-transparent hover:text-white transition-all shadow-[2px_2px_0_0_rgba(255,255,255,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]"
        >
          CLIENT LOGIN
        </button>
      </div>

      {/* Mobile Toggle Button */}
      <div className="flex md:hidden items-center gap-4">
        <button 
          onClick={onLoginClick} 
          className="px-4 py-1.5 bg-white text-black border-2 border-white hover:bg-transparent hover:text-white transition-all text-xs font-bold"
        >
          LOGIN
        </button>
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="text-white hover:text-orange-500 transition-colors p-1"
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-[#050505] border-b border-neutral-900 p-4 flex flex-col space-y-4 font-semibold text-neutral-400 font-mono text-sm md:hidden animate-in slide-in-from-top-2">
          <Link to="/insights/well-pump-short-cycling" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Field Guide</Link>
          <a href="https://solve.ruralutilitycost.com" target="_blank" rel="noopener noreferrer" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>DIY Kits</a>
          <a href="mailto:contact@automationsolve.com" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Contact Us</a>
        </div>
      )}
    </nav>
  );
}
