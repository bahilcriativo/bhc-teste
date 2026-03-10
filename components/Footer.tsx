
import React from 'react';
import { NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-black py-20 px-6 lg:px-10 border-t border-white/10">
      <div className="max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-20">
          <div>
            <h2 className="text-6xl lg:text-8xl font-black pentagram-heading mb-10">Vamos <br/> conversar?</h2>
            <a href="mailto:hello@bahil.criativo" className="text-2xl lg:text-4xl font-light hover:text-gray-400 transition-colors border-b border-white/20 pb-2">
              hello@bahil.criativo
            </a>
          </div>
          <div className="grid grid-cols-2 gap-10">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Social</h4>
              <ul className="space-y-4">
                <li><a href="#" className="text-sm hover:text-gray-400 transition-colors">Instagram</a></li>
                <li><a href="#" className="text-sm hover:text-gray-400 transition-colors">LinkedIn</a></li>
                <li><a href="#" className="text-sm hover:text-gray-400 transition-colors">Behance</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-6">Menu</h4>
              <ul className="space-y-4">
                {NAV_LINKS.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-sm hover:text-gray-400 transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-[0.3em] text-gray-600 font-bold">
            &copy; 2024 Bahil Criativo. Todos os direitos reservados.
          </p>
          <div className="flex gap-10">
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-600 font-bold">São Paulo, BR</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-600 font-bold">Remote Worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
