import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navLinks } from '../data/mock';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('accueil');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const goTo = (id: string) => {
    setActive(id);
    setOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#1C1C1C]/85 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/30'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 sm:h-18 items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goTo('accueil')}
            className="group flex items-center gap-2.5"
          >
            <span className="relative flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6F00] via-[#8B0000] to-[#40E0D0] shadow-lg shadow-[#FF6F00]/30">
              <span className="font-display text-sm font-bold text-[#FAF3E0]">A</span>
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#40E0D0] animate-pulse" />
            </span>
            <span className="text-left leading-tight">
              <span className="block font-display text-lg font-bold tracking-tight text-[#FAF3E0] group-hover:text-[#F4C95F] transition-colors">
                Afrikana
              </span>
              <span className="hidden sm:block text-[10px] uppercase tracking-[0.22em] text-[#DEB887]/80">
                Encyclopédie vivante
              </span>
            </span>
          </button>

          <nav className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-1 backdrop-blur-md">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => goTo(link.id)}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  active === link.id ? 'text-[#1C1C1C]' : 'text-[#FAF3E0]/80 hover:text-[#F4C95F]'
                }`}
              >
                {active === link.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F4C95F] to-[#FF6F00]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              type="button"
              onClick={() => goTo('explorer')}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6F00] to-[#8B0000] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-[#8B0000]/35"
            >
              Rechercher
            </motion.button>
            <button
              type="button"
              aria-label="Menu"
              onClick={() => setOpen((v) => !v)}
              className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5"
            >
              <span className="flex flex-col gap-1.5">
                <span className={`h-0.5 w-5 bg-[#FAF3E0] transition-transform ${open ? 'translate-y-2 rotate-45' : ''}`} />
                <span className={`h-0.5 w-5 bg-[#FAF3E0] transition-opacity ${open ? 'opacity-0' : ''}`} />
                <span className={`h-0.5 w-5 bg-[#FAF3E0] transition-transform ${open ? '-translate-y-2 -rotate-45' : ''}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden overflow-hidden border-t border-white/10 bg-[#1C1C1C]/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.id}
                  type="button"
                  initial={{ x: -12, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => goTo(link.id)}
                  className="flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left text-[#FAF3E0] hover:bg-white/5"
                >
                  <span className="font-medium">{link.label}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#40E0D0]" />
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
