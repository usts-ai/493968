import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { featuredArticles } from '../data/mock';

const FeaturedCarousel: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % featuredArticles.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, []);

  const article = featuredArticles[index];

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-2xl shadow-black/40">
      <div className="relative min-h-[420px] sm:min-h-[480px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={article.id}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <img
              src={article.image}
              alt={article.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-[#1C1C1C]/55 to-[#1C1C1C]/15" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000]/35 via-transparent to-[#40E0D0]/15" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 flex h-full min-h-[420px] sm:min-h-[480px] flex-col justify-end p-5 sm:p-8">
          <motion.div
            key={`copy-${article.id}`}
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.55 }}
            className="max-w-xl space-y-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#FF6F00] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
                À la une
              </span>
              <span className="rounded-full border border-white/25 bg-black/30 px-3 py-1 text-[11px] text-[#FAF3E0] backdrop-blur-sm">
                {article.category}
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-[#FAF3E0]">
              {article.title}
            </h2>
            <p className="text-sm sm:text-base text-[#FAF3E0]/80 leading-relaxed">
              {article.excerpt}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                type="button"
                className="rounded-full bg-gradient-to-r from-[#F4C95F] to-[#FF6F00] px-5 py-2.5 text-sm font-semibold text-[#1C1C1C] shadow-lg shadow-[#FF6F00]/30"
              >
                Lire l’article
              </motion.button>
              <span className="text-xs text-[#DEB887]">
                {article.author} · {article.readTime} · {article.views} vues
              </span>
            </div>
          </motion.div>

          <div className="mt-6 flex items-center gap-2">
            {featuredArticles.map((item, i) => (
              <button
                key={item.id}
                type="button"
                aria-label={`Article ${i + 1}`}
                onClick={() => setIndex(i)}
                className="group relative h-1.5 flex-1 overflow-hidden rounded-full bg-white/20"
              >
                <motion.span
                  className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-[#40E0D0] to-[#F4C95F]"
                  animate={{ width: i === index ? '100%' : i < index ? '100%' : '0%' }}
                  transition={{ duration: i === index ? 5.2 : 0.3 }}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturedCarousel;
