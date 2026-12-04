import React from 'react';
import { motion } from 'framer-motion';
import type { Article } from '../data/mock';

type Props = {
  article: Article;
  index?: number;
  compact?: boolean;
};

const ArticleCard: React.FC<Props> = ({ article, index = 0, compact = false }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className={`card-shine group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] ${
        compact ? '' : 'sm:flex'
      }`}
    >
      <div className={`relative overflow-hidden ${compact ? 'h-44' : 'h-48 sm:h-auto sm:w-44 sm:min-h-[160px]'} shrink-0`}>
        <img
          src={article.image}
          alt={article.title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/80 via-transparent to-transparent" />
        {article.isOffline && (
          <span className="absolute left-3 top-3 rounded-full bg-[#40E0D0] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-[#1C1C1C]">
            Hors ligne
          </span>
        )}
      </div>
      <div className="relative flex flex-1 flex-col gap-2 p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2 text-[11px]">
          <span className="rounded-full bg-[#8B0000]/80 px-2.5 py-1 font-medium text-[#FAF3E0]">
            {article.category}
          </span>
          <span className="text-[#DEB887]">{article.readTime}</span>
          <span className="text-[#FAF3E0]/40">·</span>
          <span className="text-[#FAF3E0]/55">{article.views} vues</span>
        </div>
        <h3 className="font-display text-lg leading-snug text-[#FAF3E0] group-hover:text-[#F4C95F] transition-colors">
          {article.title}
        </h3>
        <p className="text-sm leading-relaxed text-[#FAF3E0]/65 line-clamp-2">{article.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="text-xs text-[#DEB887]">{article.author}</span>
          <span className="text-xs font-semibold text-[#40E0D0] opacity-0 translate-x-2 transition-all group-hover:opacity-100 group-hover:translate-x-0">
            Lire →
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export default ArticleCard;
