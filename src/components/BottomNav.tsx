import React, { useState } from 'react';
import { motion } from 'framer-motion';

const tabs = [
  { id: 'accueil', label: 'Accueil', icon: 'home' },
  { id: 'categories', label: 'Catégories', icon: 'grid' },
  { id: 'explorer', label: 'Recherche', icon: 'search' },
  { id: 'contribuer', label: 'Profil', icon: 'user' },
];

const Icon: React.FC<{ name: string; active: boolean }> = ({ name, active }) => {
  const stroke = active ? '#1C1C1C' : '#FAF3E0';
  const common = { width: 20, height: 20, fill: 'none', stroke, strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  if (name === 'home') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <path d="M3 11.5 12 4l9 7.5" />
        <path d="M6 10.5V20h12v-9.5" />
      </svg>
    );
  }
  if (name === 'grid') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <rect x="4" y="4" width="7" height="7" rx="1.5" />
        <rect x="13" y="4" width="7" height="7" rx="1.5" />
        <rect x="4" y="13" width="7" height="7" rx="1.5" />
        <rect x="13" y="13" width="7" height="7" rx="1.5" />
      </svg>
    );
  }
  if (name === 'search') {
    return (
      <svg {...common} viewBox="0 0 24 24">
        <circle cx="11" cy="11" r="6.5" />
        <path d="M16.5 16.5 20 20" />
      </svg>
    );
  }
  return (
    <svg {...common} viewBox="0 0 24 24">
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5" />
    </svg>
  );
};

const BottomNav: React.FC = () => {
  const [active, setActive] = useState('accueil');

  const goTo = (id: string) => {
    setActive(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="fixed bottom-4 inset-x-0 z-50 flex justify-center px-4 md:hidden pointer-events-none">
      <motion.nav
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, type: 'spring', stiffness: 260, damping: 24 }}
        className="pointer-events-auto flex w-full max-w-md items-center justify-between rounded-[1.6rem] border border-white/15 bg-[#1C1C1C]/90 px-2 py-2 shadow-2xl shadow-black/50 backdrop-blur-xl"
      >
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => goTo(tab.id)}
              className="relative flex flex-1 flex-col items-center gap-1 rounded-2xl px-2 py-2"
            >
              {isActive && (
                <motion.span
                  layoutId="bottom-pill"
                  className="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#F4C95F] to-[#FF6F00]"
                  transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                />
              )}
              <span className="relative z-10 flex flex-col items-center gap-0.5">
                <Icon name={tab.icon} active={isActive} />
                <span className={`text-[10px] font-medium ${isActive ? 'text-[#1C1C1C]' : 'text-[#FAF3E0]/70'}`}>
                  {tab.label}
                </span>
              </span>
            </button>
          );
        })}
      </motion.nav>
    </div>
  );
};

export default BottomNav;
