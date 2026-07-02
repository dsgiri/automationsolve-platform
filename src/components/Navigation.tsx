import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

interface NavigationProps {
  onLoginClick: () => void;
}

export function Navigation({ onLoginClick }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-[#050505]/90 backdrop-blur-md border-b border-neutral-900 w-full font-mono uppercase text-xs md:text-sm">
      <div className="relative flex justify-between items-center px-4 md:px-8 py-4 md:py-6 max-w-7xl mx-auto w-full">
        <Link to="/" className="text-lg md:text-2xl font-bold tracking-tighter text-white hover:text-orange-500 transition-colors font-sans truncate pr-2">
          AUTOMATION.SOLVE.
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6 md:space-x-8 font-semibold text-neutral-400 shrink-0">
          <a href="#suite" className="hover:text-white transition-colors">Hardware Kits</a>
          <a href="#use-cases" className="hover:text-white transition-colors">Use Cases</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
          <Link to="/fault-detection" className="hover:text-white transition-colors">Dashboard</Link>
          <Link to="/insights/well-pump-short-cycling" className="hover:text-white transition-colors">Field Guide</Link>
          <a href="mailto:contact@automationsolve.com" className="hover:text-white transition-colors">Contact</a>
          
          <a href="#suite" className="px-6 py-2 bg-orange-500 text-black border-2 border-orange-500 hover:bg-transparent hover:text-orange-500 transition-all shadow-[2px_2px_0_0_rgba(249,115,22,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px]">
            [ View Kits ]
          </a>
        </div>

        {/* Mobile Toggle Button */}
        <div className="flex md:hidden items-center gap-4">
          <a href="#suite" className="px-4 py-1.5 bg-orange-500 text-black border-2 border-orange-500 hover:bg-transparent hover:text-orange-500 transition-all text-xs font-bold">
            KITS
          </a>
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
            <a href="#suite" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Hardware Kits</a>
            <a href="#use-cases" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Use Cases</a>
            <a href="#how-it-works" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>How It Works</a>
            <Link to="/fault-detection" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Dashboard</Link>
            <Link to="/insights/well-pump-short-cycling" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Field Guide</Link>
            <a href="mailto:contact@automationsolve.com" className="block py-2 hover:text-white transition-colors" onClick={() => setIsOpen(false)}>Contact</a>
          </div>
        )}
      </div>
    </nav>
  );
}
