import React from 'react';
import { motion } from 'framer-motion';

const socials = [
  { name: 'WhatsApp', href: '#', color: '#25D366' },
  { name: 'LinkedIn', href: '#', color: '#0A66C2' },
  { name: 'X', href: '#', color: '#FAF3E0' },
  { name: 'Instagram', href: '#', color: '#FF6F00' },
];

const columns = [
  {
    title: 'Explorer',
    links: ['Accueil', 'Catégories', 'Recherche', 'Articles hors ligne'],
  },
  {
    title: 'Communauté',
    links: ['Contribuer', 'Profil', 'Notifications', 'Faire un don'],
  },
  {
    title: 'Légal',
    links: ['Mentions légales', 'Confidentialité', 'RGPD', 'Contact'],
  },
];

const Footer: React.FC = () => {
  return (
    <footer className="relative mt-10 border-t border-white/10 bg-[#140f0c] overflow-hidden">
      <div className="absolute inset-0 opacity-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 20% 0%, rgba(255,111,0,0.25), transparent 60%), radial-gradient(ellipse 40% 50% at 90% 100%, rgba(64,224,208,0.18), transparent 55%)',
        }}
      />
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF6F00] to-[#8B0000] font-display text-lg font-bold text-white">
                A
              </span>
              <div>
                <p className="font-display text-2xl font-bold text-[#FAF3E0]">Afrikana</p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#DEB887]">Monde afro-caribéen</p>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#FAF3E0]/70">
              L’encyclopédie collaborative pour consulter, partager et enrichir les savoirs du monde afro-caribéen — où que vous soyez, même hors ligne.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  whileHover={{ y: -4, scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium transition-colors hover:border-white/40"
                  style={{ color: s.color }}
                >
                  {s.name}
                </motion.a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-4 font-display text-lg text-[#F4C95F]">{col.title}</h3>
              <ul className="space-y-2.5">
                {col.links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replace(/\s+/g, '-')}`}
                      className="group inline-flex items-center gap-2 text-sm text-[#FAF3E0]/65 transition-colors hover:text-[#40E0D0]"
                    >
                      <span className="h-px w-0 bg-[#40E0D0] transition-all group-hover:w-3" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-[#FAF3E0]/45">
            © {new Date().getFullYear()} Afrikana — Démo visuelle. Tous droits réservés.
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-[#FAF3E0]/45">
            <a href="#mentions" className="hover:text-[#F4C95F] transition-colors">Mentions légales</a>
            <a href="#rgpd" className="hover:text-[#F4C95F] transition-colors">RGPD</a>
            <a href="#contact" className="hover:text-[#F4C95F] transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
