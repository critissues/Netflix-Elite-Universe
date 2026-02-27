import React, { useState, useEffect } from 'react';
import { Search, Globe, Menu, X } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';
import { cn } from '../lib/utils';

interface NavbarProps {
  currentLang: Language;
  onLangChange: (lang: Language) => void;
  onSearch: (query: string) => void;
  onToggleSidebar: () => void;
  onHomeClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentLang, onLangChange, onSearch, onToggleSidebar, onHomeClick }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const t = translations[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setSearchQuery(query);
    onSearch(query);
  };

  return (
    <nav className={cn(
      "fixed top-0 w-full z-50 transition-colors duration-300 px-4 md:px-12 py-4 flex items-center justify-between",
      isScrolled ? "bg-black/90 backdrop-blur-md border-bottom border-white/10" : "bg-gradient-to-b from-black/80 to-transparent"
    )}>
      <div className="flex items-center gap-4 md:gap-8">
        <button onClick={onToggleSidebar} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <Menu className="w-6 h-6 text-white" />
        </button>
        <h1 className="text-red-600 text-2xl md:text-4xl font-black tracking-tighter cursor-pointer" onClick={onHomeClick}>
          NETFLIX
        </h1>
      </div>

      <div className="flex items-center gap-2 md:gap-6">
        <div className="relative group hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-white transition-colors" />
          <input
            type="text"
            value={searchQuery}
            onChange={handleSearchChange}
            placeholder={t.search}
            className="bg-black/40 border border-white/20 rounded-full py-2 pl-10 pr-4 text-sm outline-none focus:border-red-600 focus:bg-black/60 transition-all w-40 md:w-64 text-white"
          />
        </div>

        <div className="flex items-center gap-2 bg-white/5 rounded-lg p-1 border border-white/10">
          <Globe className="w-4 h-4 text-gray-400 ml-2" />
          <select
            value={currentLang}
            onChange={(e) => onLangChange(e.target.value as Language)}
            className="bg-transparent text-white text-xs font-medium outline-none cursor-pointer pr-2 py-1"
          >
            <option value="el" className="bg-zinc-900">Ελληνικά</option>
            <option value="en" className="bg-zinc-900">English</option>
            <option value="de" className="bg-zinc-900">Deutsch</option>
            <option value="sq" className="bg-zinc-900">Shqip</option>
          </select>
        </div>
      </div>
    </nav>
  );
};
