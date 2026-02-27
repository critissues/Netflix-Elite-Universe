import React from 'react';
import { X, Film, Tv } from 'lucide-react';
import { Language } from '../types';
import { movieGenres, translations } from '../translations';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
  onGenreSelect: (id: number, type: 'movie' | 'tv', name: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, currentLang, onGenreSelect }) => {
  const t = translations[currentLang];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-72 bg-zinc-950 border-r border-white/10 z-[70] overflow-y-auto custom-scrollbar"
          >
            <div className="p-6 flex items-center justify-between border-b border-white/10 sticky top-0 bg-zinc-950 z-10">
              <h2 className="text-white font-black text-xl tracking-tight uppercase">{t.genres}</h2>
              <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                <X className="w-6 h-6 text-white" />
              </button>
            </div>

            <div className="p-4 space-y-8">
              <section>
                <div className="flex items-center gap-2 mb-4 px-2">
                  <Film className="w-5 h-5 text-red-600" />
                  <h3 className="text-gray-400 font-bold uppercase text-xs tracking-widest">{t.movies}</h3>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {Object.entries(movieGenres).map(([id, names]) => (
                    <button
                      key={`movie-${id}`}
                      onClick={() => onGenreSelect(Number(id), 'movie', names[currentLang])}
                      className="text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                    >
                      {names[currentLang]}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <div className="flex items-center gap-2 mb-4 px-2">
                  <Tv className="w-5 h-5 text-red-600" />
                  <h3 className="text-gray-400 font-bold uppercase text-xs tracking-widest">{t.series}</h3>
                </div>
                <div className="grid grid-cols-1 gap-1">
                  {/* TMDB TV Genres are slightly different but overlap, for simplicity we use a subset or similar mapping */}
                  {[10759, 16, 35, 80, 99, 18, 10751, 10762, 9648, 10765].map(id => {
                    const name = movieGenres[id]?.[currentLang] || (id === 10759 ? (currentLang === 'el' ? 'Δράση & Περιπέτεια' : 'Action & Adventure') : 'Genre');
                    return (
                      <button
                        key={`tv-${id}`}
                        onClick={() => onGenreSelect(id, 'tv', name)}
                        className="text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 rounded-lg transition-all"
                      >
                        {name}
                      </button>
                    );
                  })}
                </div>
              </section>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
};
