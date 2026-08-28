import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useAnimation } from 'motion/react';
import { 
  Building2, 
  MapPin, 
  Star, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  Play, 
  Pause, 
  Sparkles, 
  ShieldCheck, 
  Zap, 
  ArrowUpRight,
  Hand,
  MessageCircle
} from 'lucide-react';
import { Language, translations } from '../lib/translations';
import { SUCCESS_STORY_LIST, SuccessStoryBase } from './SuccessStories';

interface TestimonialsCarouselProps {
  lang?: Language;
  theme?: 'dark' | 'light';
  onFilterChange?: (category: 'all' | 'erp' | 'ads' | 'seo' | 'web') => void;
  selectedCategory?: 'all' | 'erp' | 'ads' | 'seo' | 'web';
}

const AUTOPLAY_INTERVAL = 6000; // 6 seconds per slide

export const TestimonialsCarousel: React.FC<TestimonialsCarouselProps> = ({
  lang = 'en',
  theme = 'dark',
  selectedCategory = 'all'
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'erp' | 'ads' | 'seo' | 'web'>(selectedCategory);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [timerKey, setTimerKey] = useState(0);

  const t = translations[lang].successStories;
  const isRtl = lang === 'ar';
  const isLight = theme === 'light';

  const filteredStories = activeCategory === 'all' 
    ? SUCCESS_STORY_LIST 
    : SUCCESS_STORY_LIST.filter(s => s.category === activeCategory);

  // Reset index when category changes
  useEffect(() => {
    setCurrentIndex(0);
    setTimerKey(prev => prev + 1);
  }, [activeCategory]);

  // Handle slide change
  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex(prevIndex => {
      let nextIndex = prevIndex + newDirection;
      if (nextIndex < 0) {
        nextIndex = filteredStories.length - 1;
      } else if (nextIndex >= filteredStories.length) {
        nextIndex = 0;
      }
      return nextIndex;
    });
    setTimerKey(prev => prev + 1);
  }, [filteredStories.length]);

  const goToSlide = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    setTimerKey(prev => prev + 1);
  };

  // Autoplay loop
  useEffect(() => {
    if (!isAutoPlaying || isHovered || isDragging || filteredStories.length <= 1) {
      return;
    }

    const timer = setInterval(() => {
      paginate(1);
    }, AUTOPLAY_INTERVAL);

    return () => clearInterval(timer);
  }, [isAutoPlaying, isHovered, isDragging, paginate, filteredStories.length, timerKey]);

  // Current story
  const safeIndex = Math.min(currentIndex, Math.max(0, filteredStories.length - 1));
  const currentBase = filteredStories[safeIndex] || SUCCESS_STORY_LIST[0];
  const currentStory = t.stories[currentBase.storyKey];
  const resultsList = [currentStory.res1, currentStory.res2, currentStory.res3];

  // Drag swipe handler
  const handleDragEnd = (event: any, info: any) => {
    setIsDragging(false);
    const swipeThreshold = 40;
    const swipeVelocity = 300;
    const offsetX = info.offset.x;
    const velocityX = info.velocity.x;

    // In RTL, dragging left increases index (if positive offsetX is right)
    const effectiveOffset = isRtl ? -offsetX : offsetX;
    const effectiveVelocity = isRtl ? -velocityX : velocityX;

    if (effectiveOffset < -swipeThreshold || effectiveVelocity < -swipeVelocity) {
      paginate(1);
    } else if (effectiveOffset > swipeThreshold || effectiveVelocity > swipeVelocity) {
      paginate(-1);
    }
  };

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? (isRtl ? -80 : 80) : (isRtl ? 80 : -80),
      opacity: 0,
      scale: 0.96,
      rotateY: dir > 0 ? 4 : -4
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        x: { type: "spring", stiffness: 320, damping: 30 },
        opacity: { duration: 0.35 },
        scale: { duration: 0.35 }
      }
    },
    exit: (dir: number) => ({
      zIndex: 0,
      x: dir < 0 ? (isRtl ? -80 : 80) : (isRtl ? 80 : -80),
      opacity: 0,
      scale: 0.96,
      rotateY: dir < 0 ? 4 : -4,
      transition: {
        x: { type: "spring", stiffness: 320, damping: 30 },
        opacity: { duration: 0.25 },
        scale: { duration: 0.25 }
      }
    })
  };

  return (
    <div 
      className="relative w-full max-w-5xl mx-auto"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Category filter pills */}
      <div className={`flex flex-wrap items-center justify-between gap-3 mb-6 pb-2 border-b ${isLight ? 'border-slate-200' : 'border-white/5'}`}>
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'all', label: t.filters.all },
            { id: 'erp', label: t.filters.erp },
            { id: 'ads', label: t.filters.ads },
            { id: 'seo', label: t.filters.seo },
            { id: 'web', label: t.filters.web }
          ].map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  isActive 
                    ? 'bg-immersive-indigo text-slate-950 shadow-[0_0_15px_rgba(129,140,248,0.4)]' 
                    : isLight
                      ? 'bg-white text-slate-600 hover:text-slate-950 hover:bg-slate-100 border border-slate-200 shadow-sm'
                      : 'bg-slate-900/50 text-immersive-slate hover:text-white hover:bg-slate-800/60 border border-white/5'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Slide Counter & Autoplay Control */}
        <div className={`flex items-center gap-3 self-end sm:self-auto text-xs ${isLight ? 'text-slate-600' : 'text-immersive-slate'}`}>
          <span className={`font-mono text-[11px] font-bold ${isLight ? 'text-slate-900 bg-white border-slate-200 shadow-sm' : 'text-white bg-slate-900/80 border-white/5'} px-2.5 py-1 rounded-lg border`}>
            {String(safeIndex + 1).padStart(2, '0')} / {String(filteredStories.length).padStart(2, '0')}
          </span>

          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            aria-label={isAutoPlaying ? t.carousel.pause : t.carousel.play}
            title={isAutoPlaying ? t.carousel.pause : t.carousel.play}
            className={`w-8 h-8 rounded-lg ${isLight ? 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700 shadow-sm' : 'bg-slate-900/80 border-white/5 hover:border-white/20 text-slate-300 hover:text-white shadow-inner'} border flex items-center justify-center transition-all`}
          >
            {isAutoPlaying ? <Pause size={12} /> : <Play size={12} className="ml-0.5" />}
          </button>
        </div>
      </div>

      {/* Main Touch Carousel Container */}
      <div className="relative overflow-hidden rounded-3xl p-1">
        {/* Subtle Ambient Card Glow */}
        <div 
          className="absolute -inset-1 rounded-3xl opacity-30 blur-2xl transition-all duration-700 pointer-events-none"
          style={{ backgroundColor: currentBase.accentColor }}
        />

        {/* Carousel Card Slider */}
        <div className="relative min-h-[460px] md:min-h-[400px] flex items-center">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={`${currentBase.id}-${activeCategory}`}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.25}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={handleDragEnd}
              className={`w-full ${isLight ? 'bg-white/95 border-slate-200/90 hover:border-slate-300 text-slate-900 shadow-[0_20px_50px_rgba(0,0,0,0.06)]' : 'bg-slate-900/90 border-white/10 hover:border-white/20 text-white shadow-[0_20px_50px_rgba(0,0,0,0.6)]'} border rounded-3xl p-6 sm:p-8 md:p-10 backdrop-blur-2xl cursor-grab active:cursor-grabbing relative overflow-hidden select-none`}
              style={{
                borderTop: `3px solid ${currentBase.accentColor}`
              }}
            >
              {/* Background ambient watermarked quote */}
              <Quote 
                size={160} 
                className={`absolute -bottom-8 right-4 ${isLight ? 'text-slate-900/[0.03]' : 'text-white/[0.03]'} pointer-events-none rotate-12`}
              />

              <div className="relative z-10 flex flex-col justify-between h-full gap-6">
                {/* Top Bar: Category, Verified Badge, Rating */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span 
                      className="text-[11px] font-extrabold uppercase tracking-wider px-3 py-1 rounded-lg border"
                      style={{
                        backgroundColor: `${currentBase.accentColor}15`,
                        borderColor: `${currentBase.accentColor}30`,
                        color: currentBase.accentColor
                      }}
                    >
                      {currentStory.categoryLabel}
                    </span>
                    <span className={`flex items-center gap-1.5 text-[10px] ${isLight ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-emerald-400 bg-emerald-950/40 border-emerald-500/20'} border px-2.5 py-1 rounded-lg font-medium`}>
                      <ShieldCheck size={12} className={isLight ? 'text-emerald-600' : 'text-emerald-400'} />
                      <span>{t.carousel.verifiedClient}</span>
                    </span>
                  </div>

                  {/* 5-Star Rating */}
                  <div className={`flex items-center gap-1 ${isLight ? 'bg-slate-50 border-slate-200 shadow-sm' : 'bg-slate-950/60 border-white/5 shadow-inner'} border px-3 py-1 rounded-lg`}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                    ))}
                    <span className={`text-[11px] font-bold ${isLight ? 'text-slate-900' : 'text-white'} ml-1.5`}>5.0</span>
                  </div>
                </div>

                {/* Main Testimonial Body */}
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <Quote 
                      size={24} 
                      className="shrink-0 mt-1 opacity-70"
                      style={{ color: currentBase.accentColor }}
                    />
                    <blockquote className={`text-base sm:text-lg md:text-xl font-medium ${isLight ? 'text-slate-900' : 'text-slate-100'} leading-relaxed italic`}>
                      "{currentStory.quote}"
                    </blockquote>
                  </div>

                  {/* Company & Location Subhead */}
                  <div className={`flex flex-wrap items-center gap-3 text-xs ${isLight ? 'text-slate-600' : 'text-immersive-slate'} pl-0 sm:pl-9`}>
                    <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'} flex items-center gap-1.5`}>
                      <Building2 size={13} className="text-immersive-indigo" />
                      {currentStory.company}
                    </span>
                    <span className={isLight ? 'text-slate-300' : 'text-slate-600'}>•</span>
                    <span className={`flex items-center gap-1 ${isLight ? 'bg-slate-100 text-slate-700' : 'bg-white/5 text-slate-300'} px-2 py-0.5 rounded text-[11px]`}>
                      <MapPin size={11} className="text-immersive-indigo" />
                      {currentStory.location}
                    </span>
                    <span className={isLight ? 'text-slate-300' : 'text-slate-600'}>•</span>
                    <span>{currentStory.industry}</span>
                  </div>
                </div>

                {/* Key Documented Metrics Grid */}
                <div className={`${isLight ? 'bg-slate-50/90 border-slate-200/90' : 'bg-slate-950/60 border-white/5'} border rounded-2xl p-4 sm:p-5`}>
                  <div className={`text-[10px] font-extrabold uppercase tracking-widest ${isLight ? 'text-slate-600' : 'text-slate-400'} flex items-center gap-1.5 mb-3`}>
                    <Zap size={12} className="text-amber-500" />
                    <span>{lang === 'ar' ? 'مؤشرات الأداء الموثقة' : 'Verified Growth Metrics'}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-3">
                    {resultsList.map((res, rIdx) => (
                      <div 
                        key={rIdx} 
                        className={`${isLight ? 'bg-white border-slate-200/80 shadow-sm hover:border-slate-300' : 'bg-slate-900/80 border-white/5 shadow-inner hover:border-white/10'} border rounded-xl p-3 text-center flex flex-col justify-center transition-colors`}
                      >
                        <div 
                          className="text-lg sm:text-xl font-extrabold tracking-tight"
                          style={{ color: currentBase.accentColor }}
                        >
                          {res.value}
                        </div>
                        <div className={`text-[10px] font-bold ${isLight ? 'text-slate-900' : 'text-white'} uppercase tracking-wider mt-0.5 truncate`}>
                          {res.label}
                        </div>
                        <div className={`text-[9px] ${isLight ? 'text-slate-500' : 'text-immersive-slate'} mt-0.5 hidden sm:block truncate`}>
                          {res.detail}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Author Info & Inquire Action */}
                <div className={`pt-3 border-t ${isLight ? 'border-slate-200' : 'border-white/5'} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4`}>
                  <div className="flex items-center gap-3">
                    <div 
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-slate-950 shrink-0 shadow-md"
                      style={{ backgroundColor: currentBase.accentColor }}
                    >
                      {currentStory.client.charAt(0)}
                    </div>
                    <div>
                      <div className={`text-sm font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{currentStory.client}</div>
                      <div className={`text-xs ${isLight ? 'text-slate-600' : 'text-immersive-slate'}`}>{currentStory.clientTitle}</div>
                    </div>
                  </div>

                  {/* Direct Inquiry Link */}
                  <a
                    href={`https://wa.me/96522902?text=${encodeURIComponent(`Hello MarufEdge, I saw your work for ${currentStory.company} (${currentStory.categoryLabel}) and would like to consult on a similar digital setup for my Oman business.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold ${isLight ? 'text-slate-900 bg-slate-100 hover:bg-emerald-600 hover:text-white border-slate-200 shadow-sm' : 'text-white bg-slate-800/90 hover:bg-emerald-600 border-white/10 shadow-inner'} border hover:border-emerald-500/30 transition-all group/btn`}
                  >
                    <MessageCircle size={13} className="text-emerald-500 group-hover/btn:text-white transition-colors" />
                    <span>{t.carousel.askAboutProject}</span>
                    <ArrowUpRight size={13} className="opacity-70 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel Navigation Buttons & Pagination Dots */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
          {/* Touch Hint */}
          <div className={`flex items-center gap-2 text-[11px] ${isLight ? 'text-slate-600' : 'text-immersive-slate'}`}>
            <Hand size={13} className="text-immersive-indigo animate-pulse" />
            <span>{t.carousel.touchHint}</span>
          </div>

          {/* Navigation Controls: Prev, Dots, Next */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => paginate(-1)}
              aria-label={t.carousel.prevBtn}
              title={t.carousel.prevBtn}
              className={`w-10 h-10 rounded-xl ${isLight ? 'bg-white border-slate-200 text-slate-800 hover:border-immersive-indigo hover:bg-slate-50 shadow-sm' : 'bg-slate-900/90 border-white/10 hover:border-immersive-indigo hover:bg-slate-800 text-white shadow-md'} border flex items-center justify-center transition-all active:scale-95 group`}
            >
              {isRtl ? (
                <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              ) : (
                <ChevronLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
              )}
            </button>

            {/* Pagination Indicator Dots */}
            <div className={`flex items-center gap-1.5 px-3 py-2 ${isLight ? 'bg-white border-slate-200 shadow-sm' : 'bg-slate-900/80 border-white/5'} border rounded-xl`}>
              {filteredStories.map((story, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={story.id}
                    onClick={() => goToSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      isActive 
                        ? 'w-6 bg-immersive-indigo shadow-[0_0_10px_rgba(129,140,248,0.6)]' 
                        : isLight 
                          ? 'w-2 bg-slate-300 hover:bg-slate-400' 
                          : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                );
              })}
            </div>

            <button
              onClick={() => paginate(1)}
              aria-label={t.carousel.nextBtn}
              title={t.carousel.nextBtn}
              className={`w-10 h-10 rounded-xl ${isLight ? 'bg-white border-slate-200 text-slate-800 hover:border-immersive-indigo hover:bg-slate-50 shadow-sm' : 'bg-slate-900/90 border-white/10 hover:border-immersive-indigo hover:bg-slate-800 text-white shadow-md'} border flex items-center justify-center transition-all active:scale-95 group`}
            >
              {isRtl ? (
                <ChevronLeft size={18} className="group-hover:-translate-x-0.5 transition-transform" />
              ) : (
                <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
              )}
            </button>
          </div>
        </div>

        {/* Live Autoplay Countdown Progress Bar */}
        {isAutoPlaying && !isHovered && !isDragging && (
          <div className={`mt-3 w-full ${isLight ? 'bg-slate-200/80' : 'bg-slate-950/40'} h-1 rounded-full overflow-hidden border ${isLight ? 'border-slate-200' : 'border-white/5'}`}>
            <motion.div
              key={timerKey}
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: AUTOPLAY_INTERVAL / 1000, ease: "linear" }}
              className="h-full bg-gradient-to-r from-immersive-indigo to-emerald-400"
            />
          </div>
        )}
      </div>
    </div>
  );
};
