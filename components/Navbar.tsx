
import React, { useState } from 'react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-[1800px] mx-auto px-6 lg:px-10 py-6 flex items-center justify-between">
        <a href="#home" className="text-xl font-black tracking-tighter uppercase">
          Bahil<span className="text-white/50">Criativo</span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="text-xs font-bold uppercase tracking-widest">Menu</span>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black z-50 flex flex-col p-10 animate-fadeIn">
          <div className="flex justify-between items-center mb-20">
            <span className="font-black uppercase tracking-tighter">Bahil</span>
            <button onClick={() => setIsOpen(false)} className="text-xs uppercase tracking-widest font-bold">Close</button>
          </div>
          <div className="flex flex-col gap-8">
            {NAV_LINKS.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-5xl font-black pentagram-heading hover:text-white/50 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
