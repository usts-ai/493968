import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import BottomNav from '../components/BottomNav';
import FeaturedCarousel from '../components/FeaturedCarousel';
import ArticleCard from '../components/ArticleCard';
import {
  categories,
  recentArticles,
  contributions,
  stats,
} from '../data/mock';

const HomePage: React.FC = () => {
  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const yParallax = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacityHero = useTransform(scrollYProgress, [0, 0.8], [1, 0.35]);
  const [query, setQuery] = useState('');
  const [activeCat, setActiveCat] = useState('all');
  const [themeDark, setThemeDark] = useState(true);

  const filtered =
    activeCat === 'all'
      ? recentArticles
      : recentArticles.filter((a) => a.category.toLowerCase() === activeCat);

  return (
    <div className={`mesh-bg grain relative min-h-screen overflow-x-hidden ${themeDark ? '' : ''}`}>
      <Header />
      <BottomNav />

      <main className="relative pb-28 md:pb-10">
        <section
          id="accueil"
          ref={heroRef}
          className="relative pt-24 sm:pt-28 pb-10 sm:pb-16 px-4 sm:px-6"
        >
          <motion.div style={{ y: yParallax, opacity: opacityHero }} className="mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 lg:gap-12 items-end">
              <div className="space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="inline-flex items-center gap-2 rounded-full border border-[#40E0D0]/30 bg-[#40E0D0]/10 px-3 py-1.5"
                >
                  <span className="h-2 w-2 rounded-full bg-[#40E0D0] animate-pulse" />
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#40E0D0]">
                    Application mobile · iOS & Android
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  className="font-display text-[2.35rem] sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
                >
                  <span className="text-[#FAF3E0]">L’encyclopédie</span>
                  <br />
                  <span className="text-gradient">afro-caribéenne</span>
                  <br />
                  <span className="text-[#FAF3E0]">dans votre poche</span>
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22, duration: 0.7 }}
                  className="max-w-lg text-base sm:text-lg leading-relaxed text-[#FAF3E0]/75"
                >
                  Consultez, recherchez et contribuez aux savoirs du monde afro-caribéen — lecture confortable, médias intégrés, mode hors ligne et synchronisation avec le wiki WordPress.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.32, duration: 0.65 }}
                  className="flex flex-wrap gap-3"
                >
                  <motion.a
                    href="#explorer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="rounded-full bg-gradient-to-r from-[#FF6F00] via-[#8B0000] to-[#8B0000] px-6 py-3 text-sm font-semibold text-white shadow-xl shadow-[#8B0000]/35"
                  >
                    Explorer les articles
                  </motion.a>
                  <motion.a
                    href="#contribuer"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    className="rounded-full border border-[#F4C95F]/50 bg-transparent px-6 py-3 text-sm font-semibold text-[#F4C95F] hover:bg-[#F4C95F]/10 transition-colors"
                  >
                    Devenir contributeur
                  </motion.a>
                </motion.div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                  {stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.07 }}
                      whileHover={{ y: -4 }}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-3 sm:p-4 backdrop-blur-sm"
                    >
                      <p className="font-display text-xl sm:text-2xl font-bold" style={{ color: stat.tone }}>
                        {stat.value}
                      </p>
                      <p className="text-[11px] uppercase tracking-wider text-[#FAF3E0]/55 mt-1">
                        {stat.label}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
                className="relative mx-auto w-full max-w-[340px] lg:max-w-none"
              >
                <div className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-[#FF6F00]/30 via-[#8B0000]/20 to-[#40E0D0]/25 blur-2xl" />
                <div className="relative rounded-[2.4rem] border border-white/20 bg-[#1C1C1C] p-2.5 shadow-2xl shadow-black/50">
                  <div className="overflow-hidden rounded-[2rem] border border-white/10">
                    <div className="flex items-center justify-between bg-black/40 px-4 py-2 text-[10px] text-[#FAF3E0]/70">
                      <span>9:41</span>
                      <span className="font-semibold tracking-wide text-[#F4C95F]">Afrikana</span>
                      <span>5G ▮▮▮</span>
                    </div>
                    <div className="relative h-[420px] sm:h-[460px]">
                      <img
                        src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=900&q=80"
                        alt="Caraïbes"
                        className="h-full w-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5 space-y-3">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#40E0D0]">À découvrir</p>
                        <p className="font-display text-2xl font-bold text-[#FAF3E0] leading-tight">
                          Mémoires des îles, voix du continent
                        </p>
                        <div className="flex gap-2">
                          <span className="rounded-full bg-[#FF6F00] px-3 py-1 text-[10px] font-semibold text-white">
                            Lecture
                          </span>
                          <span className="rounded-full bg-white/15 px-3 py-1 text-[10px] text-[#FAF3E0] backdrop-blur">
                            Hors ligne
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </section>

        <section id="categories" className="px-4 sm:px-6 py-10 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#FF6F00]">Navigation</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-1">
                  Catégories vivantes
                </h2>
              </div>
              <a href="#explorer" className="hidden sm:inline text-sm text-[#40E0D0] hover:text-[#F4C95F] transition-colors">
                Tout voir →
              </a>
            </div>

            <div className="hide-scroll flex gap-4 overflow-x-auto pb-3 -mx-1 px-1 snap-x snap-mandatory">
              {categories.map((cat, i) => (
                <motion.button
                  key={cat.id}
                  type="button"
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  whileHover={{ y: -8 }}
                  onClick={() => {
                    setActiveCat(cat.name.toLowerCase());
                    document.getElementById('explorer')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="group relative snap-start shrink-0 w-[200px] sm:w-[220px] overflow-hidden rounded-[1.6rem] border border-white/10 text-left"
                >
                  <div className="relative h-36">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${cat.accent}cc, transparent 70%)` }} />
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="font-display text-xl font-bold text-white">{cat.name}</p>
                    <p className="text-xs text-white/80">{cat.count} articles</p>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 py-6 sm:py-10">
          <div className="mx-auto max-w-6xl">
            <FeaturedCarousel />
          </div>
        </section>

        <section id="explorer" className="px-4 sm:px-6 py-10 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#40E0D0]">Recherche</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-1">
                  Explorer la mémoire collective
                </h2>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setThemeDark((v) => !v)}
                  className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-medium text-[#FAF3E0] hover:border-[#F4C95F]/50 transition-colors"
                >
                  {themeDark ? 'Mode clair' : 'Mode sombre'}
                </button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className={`mb-6 rounded-[1.5rem] border p-2 sm:p-3 transition-colors ${
                themeDark
                  ? 'border-white/10 bg-white/[0.04]'
                  : 'border-[#DEB887]/40 bg-[#FAF3E0] text-[#1C1C1C]'
              }`}
            >
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Rechercher un article, une personnalité, une île…"
                    className={`w-full rounded-[1.1rem] border-0 px-4 py-3.5 text-sm outline-none ${
                      themeDark
                        ? 'bg-[#1C1C1C]/80 text-[#FAF3E0] placeholder:text-[#FAF3E0]/40'
                        : 'bg-white text-[#1C1C1C] placeholder:text-[#1C1C1C]/40'
                    }`}
                  />
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  className="rounded-[1.1rem] bg-gradient-to-r from-[#FF6F00] to-[#8B0000] px-6 py-3.5 text-sm font-semibold text-white"
                >
                  Chercher
                </motion.button>
              </div>
              <div className="hide-scroll mt-3 flex gap-2 overflow-x-auto pb-1">
                <button
                  type="button"
                  onClick={() => setActiveCat('all')}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    activeCat === 'all'
                      ? 'bg-[#FF6F00] text-white'
                      : themeDark
                        ? 'bg-white/5 text-[#FAF3E0]/70 hover:bg-white/10'
                        : 'bg-[#1C1C1C]/8 text-[#1C1C1C]/70'
                  }`}
                >
                  Tous
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setActiveCat(cat.name.toLowerCase())}
                    className={`shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      activeCat === cat.name.toLowerCase()
                        ? 'bg-[#FF6F00] text-white'
                        : themeDark
                          ? 'bg-white/5 text-[#FAF3E0]/70 hover:bg-white/10'
                          : 'bg-[#1C1C1C]/8 text-[#1C1C1C]/70'
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="grid gap-4 sm:gap-5">
              {(query
                ? filtered.filter(
                    (a) =>
                      a.title.toLowerCase().includes(query.toLowerCase()) ||
                      a.excerpt.toLowerCase().includes(query.toLowerCase())
                  )
                : filtered
              ).map((article, i) => (
                <ArticleCard key={article.id} article={article} index={i} />
              ))}
            </div>
          </div>
        </section>

        <section id="contribuer" className="px-4 sm:px-6 py-10 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-6 lg:gap-8">
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#8B0000]/40 via-[#1C1C1C] to-[#1C1C1C] p-6 sm:p-8"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FF6F00]/25 blur-3xl" />
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#F4C95F]">Communauté</p>
                <h2 className="font-display text-3xl font-bold text-[#FAF3E0] mt-2 mb-3">
                  Contribuez à l’encyclopédie
                </h2>
                <p className="text-sm leading-relaxed text-[#FAF3E0]/70 mb-6">
                  Lecteurs, contributeurs autorisés et administrateurs : proposez des articles, suivez vos contributions et partagez en un clic sur WhatsApp, LinkedIn ou X.
                </p>
                <div className="space-y-3 mb-6">
                  {['Proposition d’articles', 'Historique des contributions', 'Rôles synchronisés WordPress'].map((item) => (
                    <div key={item} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#40E0D0]/20 text-[#40E0D0] text-sm">✓</span>
                      <span className="text-sm text-[#FAF3E0]">{item}</span>
                    </div>
                  ))}
                </div>
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="button"
                  className="rounded-full bg-[#FAF3E0] px-6 py-3 text-sm font-semibold text-[#1C1C1C]"
                >
                  Ouvrir mon profil
                </motion.button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 sm:p-8"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#FF6F00]">Fil vivant</p>
                <h3 className="font-display text-2xl font-bold text-[#FAF3E0] mt-2 mb-5">
                  Dernières contributions
                </h3>
                <div className="space-y-4">
                  {contributions.map((c, i) => (
                    <motion.div
                      key={c.id}
                      initial={{ opacity: 0, y: 12 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                      whileHover={{ x: 4 }}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-3"
                    >
                      <img
                        src={c.avatar}
                        alt={c.user}
                        className="h-12 w-12 rounded-2xl object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-sm text-[#FAF3E0]">
                          <span className="font-semibold text-[#F4C95F]">{c.user}</span>{' '}
                          {c.action}{' '}
                          <span className="text-[#40E0D0]">{c.article}</span>
                        </p>
                        <p className="text-[11px] text-[#FAF3E0]/45 mt-0.5">{c.time}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="px-4 sm:px-6 py-6">
          <div className="mx-auto max-w-6xl">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative overflow-hidden rounded-[2rem] border border-[#40E0D0]/25"
            >
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1400&q=80"
                alt="Horizon caribéen"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#1C1C1C] via-[#1C1C1C]/85 to-[#1C1C1C]/45" />
              <div className="relative grid md:grid-cols-2 gap-6 p-6 sm:p-10">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#40E0D0]">Mode hors ligne</p>
                  <h2 className="font-display text-3xl font-bold text-[#FAF3E0] mt-2 mb-3">
                    Emportez vos articles partout
                  </h2>
                  <p className="text-sm leading-relaxed text-[#FAF3E0]/75 mb-5">
                    Téléchargez vos lectures favorites, synchronisez plus tard et gardez l’accès même sans connexion — parfait pour voyager entre les îles.
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    type="button"
                    className="rounded-full bg-[#40E0D0] px-6 py-3 text-sm font-semibold text-[#1C1C1C]"
                  >
                    Gérer mes téléchargements
                  </motion.button>
                </div>
                <div className="flex flex-col justify-center gap-3">
                  {[
                    { title: '58 articles sauvegardés', sub: 'Prêts à lire hors ligne' },
                    { title: 'Médias YouTube & Spotify', sub: 'Intégrés dans la lecture' },
                    { title: 'Notifications douces', sub: 'Nouveaux articles & réponses' },
                  ].map((item) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-white/15 bg-black/35 px-4 py-3 backdrop-blur-md"
                    >
                      <p className="text-sm font-semibold text-[#FAF3E0]">{item.title}</p>
                      <p className="text-xs text-[#DEB887]">{item.sub}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="apropos" className="px-4 sm:px-6 py-10 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-8 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-[2rem] border border-white/10"
              >
                <img
                  src="https://images.unsplash.com/photo-1548574505-5e239809ee19?w=900&q=80"
                  alt="Paysage antillais"
                  className="h-72 sm:h-96 w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-display text-xl text-[#FAF3E0]">Une mémoire partagée, une app moderne</p>
                </div>
              </motion.div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#FF6F00]">À propos</p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-2 mb-4">
                  Simple, moderne, évolutive
                </h2>
                <p className="text-sm sm:text-base leading-relaxed text-[#FAF3E0]/75 mb-4">
                  Afrikana connecte l’application mobile au site WordPress existant via API REST. Authentification par rôles, cache local, conformité RGPD et ouverture vers de futures intégrations IA.
                </p>
                <div className="grid sm:grid-cols-2 gap-3">
                  {[
                    { t: 'Lecture confortable', d: 'Typographie soignée, thème clair/sombre' },
                    { t: 'Partage natif', d: 'WhatsApp, LinkedIn, X et plus' },
                    { t: 'Dons solidaires', d: 'Lien externe ou module léger' },
                    { t: 'Stores prêts', d: 'Publication App Store & Google Play' },
                  ].map((item) => (
                    <motion.div
                      key={item.t}
                      whileHover={{ y: -3 }}
                      className="rounded-2xl border border-white/10 bg-white/[0.04] p-4"
                    >
                      <p className="font-semibold text-[#F4C95F] text-sm">{item.t}</p>
                      <p className="text-xs text-[#FAF3E0]/60 mt-1">{item.d}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;
