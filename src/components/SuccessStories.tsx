import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  MapPin,
  Star, 
  Quote, 
  ArrowUpRight, 
  Sparkles,
  Zap,
  ShieldCheck,
  SlidersHorizontal,
  LayoutGrid
} from 'lucide-react';
import { Language, translations } from '../lib/translations';
import { TestimonialsCarousel } from './TestimonialsCarousel';

export interface SuccessStoryBase {
  id: string;
  category: 'erp' | 'ads' | 'seo' | 'web';
  accentColor: string;
  storyKey: 'alyarmook' | 'almaha' | 'muscatAuto' | 'naseem' | 'omanElite' | 'zahrat';
}

export const SUCCESS_STORY_LIST: SuccessStoryBase[] = [
  {
    id: 'al-yarmook',
    category: 'erp',
    accentColor: '#818cf8',
    storyKey: 'alyarmook'
  },
  {
    id: 'al-maha-sweets',
    category: 'ads',
    accentColor: '#f59e0b',
    storyKey: 'almaha'
  },
  {
    id: 'muscat-precision-auto',
    category: 'seo',
    accentColor: '#10b981',
    storyKey: 'muscatAuto'
  },
  {
    id: 'naseem-al-khaleej',
    category: 'web',
    accentColor: '#38bdf8',
    storyKey: 'naseem'
  },
  {
    id: 'oman-elite-supplies',
    category: 'erp',
    accentColor: '#818cf8',
    storyKey: 'omanElite'
  },
  {
    id: 'zahrat-al-sharq',
    category: 'ads',
    accentColor: '#ec4899',
    storyKey: 'zahrat'
  }
];

export const SuccessStories: React.FC<{ lang?: Language; theme?: 'dark' | 'light' }> = ({ 
  lang = 'en',
  theme = 'dark'
}) => {
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [activeFilter, setActiveFilter] = useState<'all' | 'erp' | 'ads' | 'seo' | 'web'>('all');

  const t = translations[lang].successStories;
  const isLight = theme === 'light';

  const filteredStories = activeFilter === 'all' 
    ? SUCCESS_STORY_LIST 
    : SUCCESS_STORY_LIST.filter(s => s.category === activeFilter);

  return (
    <section id="success-stories" className="relative py-24 z-10 px-6 overflow-hidden">
      {/* Background ambient lighting */}
      <div className={`absolute top-1/4 left-0 w-96 h-96 ${isLight ? 'bg-indigo-400/10' : 'bg-indigo-600/10'} rounded-full blur-[140px] pointer-events-none -translate-x-1/2`} />
      <div className={`absolute bottom-1/4 right-0 w-96 h-96 ${isLight ? 'bg-emerald-400/10' : 'bg-emerald-600/10'} rounded-full blur-[140px] pointer-events-none translate-x-1/2`} />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6"
        >
          <div>
            <div className="flex items-center gap-2 text-[10px] font-extrabold text-immersive-indigo uppercase tracking-[0.3em] mb-3">
              <Sparkles size={13} className="text-immersive-indigo" />
              <span>{t.badge}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight main-title-gradient leading-[1.15]">
              {t.title}
            </h2>
            <p className={`text-sm md:text-base ${isLight ? 'text-slate-600' : 'text-immersive-slate'} mt-3 max-w-2xl leading-relaxed`}>
              {t.subtitle}
            </p>
          </div>

          {/* Quick Stats Pill & View Mode Switcher */}
          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            <div className={`flex items-center gap-4 ${isLight ? 'bg-white/90 border-slate-200/90 shadow-sm text-slate-900' : 'bg-slate-900/60 border-white/10 text-white'} border rounded-2xl p-3.5 backdrop-blur-md shadow-lg`}>
              <div className="flex items-center gap-1 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className={`h-5 w-px ${isLight ? 'bg-slate-200' : 'bg-white/10'}`} />
              <div className="text-xs">
                <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'} block`}>{t.ratingText}</span>
                <span className={`text-[10px] ${isLight ? 'text-slate-500' : 'text-immersive-slate'} uppercase tracking-wider`}>{t.ratingSub}</span>
              </div>
            </div>

            {/* View Mode Toggle: Carousel vs Grid */}
            <div className={`flex items-center p-1 ${isLight ? 'bg-slate-100/90 border-slate-200' : 'bg-slate-900/80 border-white/10'} border rounded-2xl shadow-inner`}>
              <button
                onClick={() => setViewMode('carousel')}
                aria-label={t.carousel.viewCarousel}
                title={t.carousel.viewCarousel}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'carousel'
                    ? 'bg-immersive-indigo text-slate-950 shadow-[0_0_12px_rgba(129,140,248,0.4)]'
                    : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-immersive-slate hover:text-white'
                }`}
              >
                <SlidersHorizontal size={13} />
                <span className="hidden sm:inline">{t.carousel.viewCarousel}</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                aria-label={t.carousel.viewGrid}
                title={t.carousel.viewGrid}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all ${
                  viewMode === 'grid'
                    ? 'bg-immersive-indigo text-slate-950 shadow-[0_0_12px_rgba(129,140,248,0.4)]'
                    : isLight ? 'text-slate-600 hover:text-slate-900' : 'text-immersive-slate hover:text-white'
                }`}
              >
                <LayoutGrid size={13} />
                <span className="hidden sm:inline">{t.carousel.viewGrid}</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Dynamic Display: Touch-Friendly Carousel OR Masonry Grid */}
        {viewMode === 'carousel' ? (
          <motion.div
            key="carousel-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            <TestimonialsCarousel lang={lang} theme={theme} selectedCategory={activeFilter} />
          </motion.div>
        ) : (
          <motion.div
            key="grid-view"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
          >
            {/* Filter Tabs for Grid View */}
            <div className={`flex flex-wrap items-center gap-2 mb-10 pb-2 border-b ${isLight ? 'border-slate-200' : 'border-white/5'}`}>
              {[
                { id: 'all', label: t.filters.all },
                { id: 'erp', label: t.filters.erp },
                { id: 'ads', label: t.filters.ads },
                { id: 'seo', label: t.filters.seo },
                { id: 'web', label: t.filters.web }
              ].map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveFilter(tab.id as any)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                      isActive 
                        ? 'bg-immersive-indigo text-slate-950 shadow-[0_0_15px_rgba(129,140,248,0.4)]' 
                        : isLight
                          ? 'bg-white text-slate-600 hover:text-slate-950 hover:bg-slate-100 border border-slate-200 shadow-sm'
                          : 'bg-slate-900/40 text-immersive-slate hover:text-white hover:bg-slate-800/60 border border-white/5'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Masonry Grid Layout */}
            <motion.div 
              layout
              className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6"
            >
              <AnimatePresence mode="popLayout">
                {filteredStories.map((base, index) => {
                  const story = t.stories[base.storyKey];
                  const resultsList = [story.res1, story.res2, story.res3];

                  return (
                    <motion.div
                      key={base.id}
                      layout
                      initial={{ opacity: 0, y: 35 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ 
                        duration: 0.55, 
                        delay: (index % 3) * 0.1, 
                        ease: [0.21, 0.47, 0.32, 0.98] 
                      }}
                      className={`break-inside-avoid ${isLight ? 'bg-white/95 border-slate-200/90 hover:border-slate-300 text-slate-900 shadow-[0_10px_30px_rgba(0,0,0,0.05)]' : 'bg-slate-900/70 border-white/10 hover:border-white/20 text-white shadow-[0_12px_35px_rgba(0,0,0,0.5)]'} border rounded-2xl p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 relative group flex flex-col justify-between`}
                      style={{
                        borderTop: `3px solid ${base.accentColor}`
                      }}
                    >
                      {/* Header info */}
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div>
                            <span 
                              className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-md mb-2 border"
                              style={{
                                backgroundColor: `${base.accentColor}15`,
                                borderColor: `${base.accentColor}30`,
                                color: base.accentColor
                              }}
                            >
                              {story.categoryLabel}
                            </span>
                            <h3 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'} group-hover:text-immersive-indigo transition-colors flex items-center gap-1.5`}>
                              {story.company}
                              <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                            </h3>
                          </div>

                          <div className={`w-8 h-8 rounded-lg ${isLight ? 'bg-slate-100 text-slate-600' : 'bg-slate-800 text-immersive-slate'} flex items-center justify-center group-hover:text-immersive-indigo border ${isLight ? 'border-slate-200' : 'border-white/5'} shrink-0`}>
                            <Building2 size={16} />
                          </div>
                        </div>

                        {/* Location & Industry badges */}
                        <div className={`flex flex-wrap items-center gap-2 text-[11px] ${isLight ? 'text-slate-600' : 'text-immersive-slate'} mb-5`}>
                          <span className={`flex items-center gap-1 ${isLight ? 'bg-slate-100 text-slate-700' : 'bg-white/5 text-slate-300'} px-2 py-0.5 rounded text-[10px]`}>
                            <MapPin size={11} className="text-immersive-indigo" />
                            {story.location}
                          </span>
                          <span className={isLight ? 'text-slate-300' : 'text-slate-600'}>•</span>
                          <span>{story.industry}</span>
                        </div>

                        {/* Quote block */}
                        <div className={`relative mb-6 ${isLight ? 'bg-slate-50 border-slate-200' : 'bg-slate-950/40 border-white/5'} p-4 rounded-xl border`}>
                          <Quote size={16} className="text-immersive-indigo opacity-70 mb-2" />
                          <p className={`text-xs ${isLight ? 'text-slate-700 font-medium' : 'text-slate-300'} leading-relaxed italic`}>
                            "{story.quote}"
                          </p>
                        </div>

                        {/* Key Metrics / Results Grid */}
                        <div className="mb-6 space-y-2.5">
                          <div className={`text-[10px] font-extrabold uppercase tracking-widest ${isLight ? 'text-slate-600' : 'text-slate-400'} flex items-center gap-1`}>
                            <Zap size={11} className="text-amber-500" />
                            <span>{lang === 'ar' ? 'مؤشرات الأداء الموثقة' : 'Documented Growth Metrics'}</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2">
                            {resultsList.map((res, rIdx) => (
                              <div 
                                key={rIdx} 
                                className={`${isLight ? 'bg-slate-50 border-slate-200/80 shadow-inner' : 'bg-slate-950/60 border-white/5'} border rounded-xl p-2.5 text-center flex flex-col justify-center`}
                              >
                                <div 
                                  className="text-base font-extrabold tracking-tight"
                                  style={{ color: base.accentColor }}
                                >
                                  {res.value}
                                </div>
                                <div className={`text-[9px] font-bold ${isLight ? 'text-slate-900' : 'text-white'} uppercase tracking-wider mt-0.5 truncate`}>
                                  {res.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Footer: Client details & tags */}
                      <div className={`pt-4 border-t ${isLight ? 'border-slate-200' : 'border-white/5'}`}>
                        <div className="flex items-center justify-between gap-2 mb-3">
                          <div className="flex items-center gap-2.5">
                            <div 
                              className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-slate-950 shrink-0"
                              style={{ backgroundColor: base.accentColor }}
                            >
                              {story.client.charAt(0)}
                            </div>
                            <div>
                              <div className={`text-xs font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{story.client}</div>
                              <div className={`text-[10px] ${isLight ? 'text-slate-600' : 'text-immersive-slate'}`}>{story.clientTitle}</div>
                            </div>
                          </div>

                          <div className={`flex items-center gap-1 text-[10px] ${isLight ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-emerald-400 bg-emerald-950/40 border-emerald-500/20'} border px-2 py-0.5 rounded-full font-medium`}>
                            <ShieldCheck size={11} className={isLight ? 'text-emerald-600' : 'text-emerald-400'} />
                            <span>{lang === 'ar' ? 'موثق' : 'Verified'}</span>
                          </div>
                        </div>

                        {/* Tags */}
                        <div className="flex flex-wrap gap-1.5">
                          {story.tags.map((tag, tIdx) => (
                            <span 
                              key={tIdx} 
                              className={`text-[9px] ${isLight ? 'bg-slate-100 text-slate-600 border-slate-200' : 'bg-slate-950/50 text-slate-400 border-white/5'} border px-2 py-0.5 rounded`}
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}

        {/* Bottom CTA Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className={`mt-16 ${isLight ? 'bg-gradient-to-r from-indigo-50 via-slate-50 to-emerald-50 border-slate-200/90 shadow-lg' : 'bg-gradient-to-r from-indigo-950/40 via-slate-900/60 to-emerald-950/40 border-white/10'} border rounded-2xl p-8 md:p-10 backdrop-blur-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left`}
        >
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-immersive-indigo block mb-1">
              {t.ctaBanner.badge}
            </span>
            <h3 className={`text-xl md:text-2xl font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>
              {t.ctaBanner.title}
            </h3>
            <p className={`text-xs md:text-sm ${isLight ? 'text-slate-600' : 'text-immersive-slate'} mt-1 max-w-xl`}>
              {t.ctaBanner.subtitle}
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <a
              href="https://wa.me/96522902"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-immersive-emerald text-white px-6 py-3.5 rounded-xl font-bold text-sm hover:brightness-110 transition-all flex items-center justify-center gap-2.5 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
            >
              <span>{t.ctaBanner.button}</span>
              <ArrowUpRight size={16} />
            </a>
            <a
              href="#contact-inquiry"
              className={`w-full sm:w-auto px-5 py-3.5 rounded-xl font-bold text-xs transition-all border flex items-center justify-center gap-2 ${
                isLight 
                  ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-sm' 
                  : 'bg-white/5 hover:bg-white/10 text-white border-white/10'
              }`}
            >
              <span>{lang === 'ar' ? 'طلب استشارة عبر النموذج' : 'Lead Inquiry Form'}</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

