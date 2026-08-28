import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { 
  BarChart3, 
  Globe2, 
  Layers, 
  Upload, 
  CheckCircle2,
  Phone,
  Key,
  Code2,
  Loader2,
  Sun,
  Moon,
  Mail,
  Send
} from 'lucide-react';
import { getAI, VEO_MODEL } from './lib/gemini';
import { SuccessStories } from './components/SuccessStories';
import { GrowthTrendChart } from './components/GrowthTrendChart';
import { ContactForm } from './components/ContactForm';
import { Language, translations } from './lib/translations';
import confetti from 'canvas-confetti';

// --- Types for AI Studio Extensions ---
declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

// --- Components ---

const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-immersive-indigo to-emerald-400 origin-left z-[100] pointer-events-none shadow-[0_0_12px_rgba(129,140,248,0.8)]"
      style={{ scaleX }}
    />
  );
};

const Navbar = ({ 
  onOpenKeyDialog, 
  hasKey, 
  lang, 
  onToggleLang,
  theme,
  onToggleTheme
}: { 
  onOpenKeyDialog: () => void; 
  hasKey: boolean;
  lang: Language;
  onToggleLang: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}) => {
  const t = translations[lang].nav;
  const isLight = theme === 'light';

  return (
    <nav className={`fixed top-0 w-full z-50 border-b backdrop-blur-xl transition-colors duration-300 ${
      isLight ? 'border-slate-200/80 bg-white/85 shadow-sm' : 'border-white/5 bg-slate-950/60'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-immersive-indigo rounded flex items-center justify-center font-extrabold text-slate-950 text-base shadow-sm">M</div>
          <span className={`font-bold tracking-tight text-base sm:text-lg ${isLight ? 'text-slate-900' : 'text-white'}`}>
            MarufEdge <span className="text-immersive-indigo">ProMedia</span>
          </span>
        </div>

        <div className={`flex items-center gap-2.5 sm:gap-4 text-xs font-bold uppercase tracking-wider ${isLight ? 'text-slate-600' : 'text-immersive-slate'}`}>
          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 text-xs font-bold tracking-widest uppercase">
            <a href="#services" className={`transition-colors ${isLight ? 'hover:text-slate-950 text-slate-600' : 'hover:text-white text-immersive-slate'}`}>{t.services}</a>
            <a href="#growth-trend" className={`transition-colors ${isLight ? 'hover:text-slate-950 text-slate-600' : 'hover:text-white text-immersive-slate'}`}>{t.growthTrend}</a>
            <a href="#success-stories" className={`transition-colors ${isLight ? 'hover:text-slate-950 text-slate-600' : 'hover:text-white text-immersive-slate'}`}>{t.successStories}</a>
            <a href="#contact-inquiry" className={`transition-colors ${isLight ? 'hover:text-slate-950 text-slate-600' : 'hover:text-white text-immersive-slate'}`}>{lang === 'ar' ? 'طلب استشارة' : 'Inquire'}</a>
            <a href="#video-lab" className={`transition-colors ${isLight ? 'hover:text-slate-950 text-slate-600' : 'hover:text-white text-immersive-slate'}`}>{t.videoLab}</a>
            <button 
              onClick={onOpenKeyDialog}
              className={`flex items-center gap-2 transition-colors ${hasKey ? 'text-emerald-500' : isLight ? 'text-indigo-600 hover:text-indigo-800' : 'text-immersive-indigo hover:text-white'}`}
            >
              <Key size={12} /> {hasKey ? t.keyActive : t.selectKey}
            </button>
          </div>

          {/* Theme Switcher Toggle */}
          <button
            onClick={onToggleTheme}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all text-xs font-bold shadow-sm group ${
              isLight 
                ? 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800 shadow-sm hover:border-slate-300' 
                : 'border-white/10 bg-slate-900/90 hover:border-immersive-indigo/50 hover:bg-slate-800/80 text-white shadow-inner'
            }`}
            title={theme === 'dark' ? t.themeLight : t.themeDark}
            aria-label={t.toggleTheme}
          >
            {theme === 'dark' ? (
              <>
                <Sun size={14} className="text-amber-400 group-hover:rotate-45 transition-transform duration-300" />
                <span className="hidden sm:inline text-[11px] font-bold text-amber-300">{t.themeLight}</span>
              </>
            ) : (
              <>
                <Moon size={14} className="text-indigo-600 group-hover:-rotate-12 transition-transform duration-300" />
                <span className="hidden sm:inline text-[11px] font-bold text-indigo-700">{t.themeDark}</span>
              </>
            )}
          </button>

          {/* Language Switcher Toggle */}
          <button
            onClick={onToggleLang}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all text-xs font-bold shadow-sm group ${
              isLight 
                ? 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800 shadow-sm hover:border-slate-300' 
                : 'border-white/10 bg-slate-900/90 hover:border-immersive-indigo/50 hover:bg-slate-800/80 text-white shadow-inner'
            }`}
            title={lang === 'en' ? 'التبديل إلى اللغة العربية' : 'Switch to English'}
            aria-label="Language Toggle"
          >
            <Globe2 size={13} className="text-immersive-indigo group-hover:rotate-45 transition-transform duration-300" />
            <span className={`transition-colors ${lang === 'en' ? 'text-immersive-indigo font-extrabold' : isLight ? 'text-slate-400' : 'text-slate-500'}`}>EN</span>
            <span className={`${isLight ? 'text-slate-300' : 'text-slate-700'} text-[10px]`}>|</span>
            <span className={`transition-colors font-arabic ${lang === 'ar' ? 'text-emerald-500 font-extrabold' : isLight ? 'text-slate-400' : 'text-slate-500'}`}>عربي</span>
          </button>

          {/* WhatsApp Direct Action Button */}
          <a 
            href="https://wa.me/96522902" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-immersive-emerald text-white px-3.5 py-1.5 sm:px-4 sm:py-2 rounded-lg hover:brightness-110 transition-all flex items-center gap-2 text-xs font-bold shadow-[0_0_15px_rgba(16,185,129,0.3)]"
          >
            <Phone size={13} />
            <span className="hidden sm:inline">{t.whatsapp}</span>
          </a>
        </div>
      </div>
    </nav>
  );
};

const ServiceCard = ({ 
  icon: Icon, 
  title, 
  description, 
  borderColor, 
  delay,
  isRtl,
  isLight
}: { 
  icon: any; 
  title: string; 
  description: string; 
  borderColor?: string; 
  delay: number;
  isRtl?: boolean;
  isLight?: boolean;
}) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
    className={`service-card-immersive group hover:-translate-y-1 hover:translate-x-1 ${
      isLight 
        ? 'hover:border-slate-300 hover:shadow-[inset_0_0_24px_rgba(129,140,248,0.06),0_12px_28px_-6px_rgba(0,0,0,0.08)]' 
        : 'hover:border-r-white/20 hover:border-y-white/20 hover:shadow-[inset_0_0_28px_rgba(129,140,248,0.12),0_12px_28px_-6px_rgba(0,0,0,0.5)]'
    } transition-all duration-300 relative overflow-hidden ${
      isRtl ? 'border-r-4 border-l-0 rounded-l-2xl rounded-r-none' : ''
    }`}
    style={isRtl ? { borderRightColor: borderColor } : { borderLeftColor: borderColor }}
  >
    {/* Subtle Inner Ambient Glow Overlay on Hover */}
    <div 
      className="absolute inset-0 bg-gradient-to-r from-transparent via-immersive-indigo/[0.04] to-immersive-indigo/[0.08] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
    />
    <div 
      className="absolute -top-10 -right-10 w-24 h-24 bg-immersive-indigo/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
    />

    <div className="relative z-10 flex items-center gap-5">
      <div className={`w-12 h-12 rounded-xl ${
        isLight ? 'bg-slate-100 text-slate-800 border-slate-200' : 'bg-slate-800 text-white border-white/10'
      } border flex items-center justify-center group-hover:bg-immersive-indigo group-hover:text-slate-950 group-hover:shadow-[0_0_16px_rgba(129,140,248,0.5)] transition-all duration-300 flex-shrink-0`}>
        <Icon size={22} />
      </div>
      <div className="flex-1">
        <h3 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-slate-100'} mb-1 group-hover:text-immersive-indigo transition-colors`}>{title}</h3>
        <p className={`text-[11px] ${isLight ? 'text-slate-600' : 'text-immersive-slate'} leading-relaxed tracking-wide group-hover:text-slate-800 transition-colors`}>{description}</p>
      </div>
    </div>
  </motion.div>
);

const LangPill = ({ label, isLight }: { label: string; isLight?: boolean }) => (
  <span className={`inline-block px-3 py-1 ${
    isLight ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-immersive-indigo/10 border-immersive-indigo/20 text-immersive-indigo'
  } border rounded-full text-[10px] font-bold uppercase tracking-wider mr-2 mb-1`}>
    {label}
  </span>
);

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    return (localStorage.getItem('marufedge_lang') as Language) || 'en';
  });

  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('marufedge_theme') as 'dark' | 'light') || 'dark';
  });

  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [statusMessage, setStatusMessage] = useState("");
  const [hasKey, setHasKey] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const t = translations[lang];
  const isRtl = lang === 'ar';
  const isLight = theme === 'light';

  const toggleLanguage = () => {
    setLang((prev) => {
      const next = prev === 'en' ? 'ar' : 'en';
      localStorage.setItem('marufedge_lang', next);
      return next;
    });
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('marufedge_theme', next);
      return next;
    });
  };

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang, isRtl]);

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    }
  }, [theme]);

  React.useEffect(() => {
    const checkKey = async () => {
      if (window.aistudio) {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasKey(selected);
      }
    };
    checkKey();
  }, []);

  const handleOpenKeyDialog = async () => {
    if (window.aistudio) {
      await window.aistudio.openSelectKey();
      setHasKey(true);
    }
  };

  const triggerConfettiExplosion = () => {
    // Center vibrant blast
    confetti({
      particleCount: 90,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#818cf8', '#10b981', '#3b82f6', '#f59e0b', '#38bdf8', '#c084fc'],
      ticks: 260,
      gravity: 0.9,
      scalar: 1.15
    });

    // Left flank cannon
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.15, y: 0.7 },
        colors: ['#818cf8', '#34d399', '#60a5fa', '#a78bfa']
      });
    }, 150);

    // Right flank cannon
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.85, y: 0.7 },
        colors: ['#818cf8', '#10b981', '#f59e0b', '#38bdf8']
      });
    }, 300);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setPreviewUrl(URL.createObjectURL(selectedFile));
      setVideoUrl(null);
      setError(null);
    }
  };

  const generateVideo = async () => {
    if (!file) return;

    const keyCheck = await window.aistudio.hasSelectedApiKey();
    if (!keyCheck) {
      setError(t.videoLab.keyError);
      return;
    }
    
    setIsGenerating(true);
    setVideoUrl(null);
    setError(null);
    setProgress(0);
    setStatusMessage(t.videoLab.initEngine);

    try {
      const ai = getAI();
      const reader = new FileReader();
      
      const base64Promise = new Promise<string>((resolve) => {
        reader.onload = () => {
          const base64 = (reader.result as string).split(',')[1];
          resolve(base64);
        };
        reader.readAsDataURL(file);
      });

      const base64Data = await base64Promise;

      setStatusMessage(t.videoLab.uploadingScene);
      
      let operation = await ai.models.generateVideos({
        model: VEO_MODEL,
        prompt: "A cinematic, moving shot of this business scene in Muscat. Professional 3D marketing style, high-end motion graphics, 4k detail.",
        image: {
          imageBytes: base64Data,
          mimeType: file.type
        },
        config: {
          numberOfVideos: 1,
          aspectRatio: '16:9',
          resolution: '720p',
        }
      });

      let pollCount = 0;
      while (!operation.done) {
        pollCount++;
        const simulatedProgress = Math.min(95, (pollCount / 20) * 100);
        setProgress(simulatedProgress);
        
        if (pollCount > 2) setStatusMessage(t.videoLab.analyzingFrames);
        if (pollCount > 10) setStatusMessage(t.videoLab.renderingTextures);

        await new Promise(r => setTimeout(r, 10000));
        operation = await ai.operations.getVideosOperation({ operation });
      }

      const videoUri = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (videoUri) {
        setStatusMessage(t.videoLab.exportingVideo);
        const apiKey = (process.env as any).API_KEY;
        const response = await fetch(videoUri, {
          method: 'GET',
          headers: {
            'x-goog-api-key': apiKey,
          },
        });
        
        if (!response.ok) throw new Error("Fetch failed.");
        
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
        setProgress(100);
        setStatusMessage(t.videoLab.readyStatus);
        triggerConfettiExplosion();
      } else {
        throw new Error("No video data.");
      }

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Generation failed.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`relative min-h-screen selection:bg-immersive-indigo selection:text-slate-950 ${isRtl ? 'font-arabic' : ''}`}>
      {/* Scroll Depth Progress Bar */}
      <ScrollProgressBar />
      
      <div className="overlay-grid" />
      <Navbar 
        onOpenKeyDialog={handleOpenKeyDialog} 
        hasKey={hasKey} 
        lang={lang} 
        onToggleLang={toggleLanguage}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Location Badge */}
      <div className={`fixed top-24 ${isRtl ? 'left-8' : 'right-8'} hidden lg:flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.2em] z-40 px-4 py-2 rounded-full border backdrop-blur-sm ${
        isLight ? 'bg-white/85 text-slate-700 border-slate-200/90 shadow-sm' : 'bg-slate-950/20 text-immersive-slate border-white/5'
      }`}>
        <span>{t.locationBadge.country}</span>
        <span className="opacity-20">/</span>
        <span>{t.locationBadge.city}</span>
        <span className="opacity-20">/</span>
        <span>{t.locationBadge.area}</span>
      </div>

      <main className="relative pt-24 pb-20 z-10">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 lg:gap-24 min-h-[calc(100vh-16rem)] items-center">
          {/* Left Panel - Branding */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? 30 : -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="text-[10px] font-extrabold text-immersive-indigo uppercase tracking-[0.3em] mb-4">
              {t.hero.tagline}
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6 main-title-gradient">
              {t.hero.title}
            </h1>
            <p className={`text-base ${isLight ? 'text-slate-600' : 'text-immersive-slate'} mb-10 leading-relaxed max-w-lg`}>
              {t.hero.subtitle}
            </p>
            
            <div className="cta-box-glass p-6 sm:p-8 max-w-lg">
              <div className={`text-[10px] font-bold ${isLight ? 'text-indigo-700' : 'text-immersive-indigo/70'} uppercase tracking-widest mb-3`}>
                {t.hero.ctaHeader}
              </div>
              <div className="mb-6 flex flex-wrap gap-y-2">
                <LangPill label={t.hero.pills.webApps} isLight={isLight} />
                <LangPill label={t.hero.pills.ecommerce} isLight={isLight} />
                <LangPill label={t.hero.pills.arabicSeo} isLight={isLight} />
              </div>
              
              <div className="flex flex-col sm:flex-row gap-3">
                <a 
                  href="https://wa.me/96522902" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-immersive-emerald text-white px-5 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:brightness-110 transition-all flex items-center justify-center gap-2.5 shadow-[0_0_20px_rgba(16,185,129,0.3)]"
                >
                  <Phone size={17} />
                  <span>{t.hero.whatsappBtn}</span>
                </a>

                <a 
                  href="#contact-inquiry"
                  className={`px-4 py-3.5 rounded-xl font-bold text-xs sm:text-sm transition-all border flex items-center justify-center gap-2 ${
                    isLight 
                      ? 'bg-white hover:bg-slate-100 text-slate-800 border-slate-300 shadow-sm' 
                      : 'bg-white/5 hover:bg-white/10 text-white border-white/10 shadow-inner'
                  }`}
                >
                  <Mail size={15} className="text-immersive-indigo" />
                  <span>{lang === 'ar' ? 'طلب استشارة' : 'Inquire Form'}</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Panel - Services */}
          <div id="services" className="space-y-4">
            <ServiceCard 
              icon={BarChart3} 
              title={t.services.ads.title} 
              description={t.services.ads.description}
              borderColor="var(--color-immersive-indigo)"
              delay={0.1}
              isRtl={isRtl}
              isLight={isLight}
            />
            <ServiceCard 
              icon={Code2} 
              title={t.services.web.title} 
              description={t.services.web.description}
              borderColor="#3b82f6"
              delay={0.2}
              isRtl={isRtl}
              isLight={isLight}
            />
            <ServiceCard 
              icon={Layers} 
              title={t.services.branding.title} 
              description={t.services.branding.description}
              borderColor="var(--color-immersive-amber)"
              delay={0.3}
              isRtl={isRtl}
              isLight={isLight}
            />
            <ServiceCard 
              icon={Globe2} 
              title={t.services.seo.title} 
              description={t.services.seo.description}
              borderColor="var(--color-immersive-emerald)"
              delay={0.4}
              isRtl={isRtl}
              isLight={isLight}
            />
          </div>
        </div>
      </main>

      {/* Growth Trend Line Chart Section */}
      <GrowthTrendChart lang={lang} theme={theme} />

      {/* Client Success Stories Section - Masonry Grid & Touch Carousel */}
      <SuccessStories lang={lang} theme={theme} />

      {/* Accessible Contact Form & Direct Lead Inquiry */}
      <ContactForm lang={lang} theme={theme} id="contact-inquiry" />

      {/* Video AI Lab Section */}
      <section id="video-lab" className="relative pb-24 z-10 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="cta-box-glass p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-immersive-indigo/5 rounded-full blur-3xl -mr-32 -mt-32" />
            
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-block px-3 py-1 bg-immersive-indigo/20 text-immersive-indigo rounded-full text-[10px] font-bold tracking-widest uppercase mb-4">
                  {t.videoLab.badge}
                </span>
                <h2 className={`text-3xl md:text-4xl font-extrabold mb-4 ${isLight ? 'text-slate-900' : 'text-white'}`}>
                  {t.videoLab.title}
                </h2>
                <p className={`${isLight ? 'text-slate-600' : 'text-immersive-slate'} text-sm mb-6 leading-relaxed max-w-md`}>
                  {t.videoLab.subtitle}
                </p>
                
                <div className="hidden lg:block space-y-3">
                  <div className={`flex items-center gap-2 text-xs ${isLight ? 'text-slate-700 font-medium' : 'text-white/70'}`}>
                    <CheckCircle2 size={14} className="text-immersive-emerald" />
                    <span>{t.videoLab.feature1}</span>
                  </div>
                  <div className={`flex items-center gap-2 text-xs ${isLight ? 'text-slate-700 font-medium' : 'text-white/70'}`}>
                    <CheckCircle2 size={14} className="text-immersive-emerald" />
                    <span>{t.videoLab.feature2}</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                {!hasKey && (
                  <div className={`absolute inset-0 z-20 ${
                    isLight ? 'bg-white/95 border-slate-200' : 'bg-slate-950/90 border-white/5'
                  } backdrop-blur-md rounded-xl flex flex-col items-center justify-center p-6 text-center border`}>
                    <Key className="text-immersive-indigo mb-4" size={32} />
                    <h3 className={`text-lg font-bold mb-2 ${isLight ? 'text-slate-900' : 'text-white'}`}>{t.videoLab.keyRequiredTitle}</h3>
                    <button 
                      onClick={handleOpenKeyDialog}
                      className="bg-immersive-indigo text-slate-950 px-6 py-2 rounded-lg font-bold text-sm hover:brightness-110 transition-all shadow-md"
                    >
                      {t.videoLab.selectKeyBtn}
                    </button>
                  </div>
                )}

                <div className={`${
                  isLight ? 'bg-slate-50/90 border-slate-300 hover:border-immersive-indigo' : 'bg-slate-950/40 border-white/10 hover:border-immersive-indigo/30'
                } border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center min-h-[320px] relative transition-all`}>
                  {videoUrl ? (
                    <div className="w-full flex flex-col items-center">
                      <video 
                        src={videoUrl} 
                        controls 
                        className="w-full h-[280px] object-cover rounded-lg shadow-2xl mb-4"
                        autoPlay 
                        loop
                      />
                      <button 
                        onClick={() => { setVideoUrl(null); setFile(null); setPreviewUrl(null); }}
                        className="text-[10px] font-bold uppercase tracking-widest text-immersive-indigo hover:text-emerald-500"
                      >
                        {t.videoLab.resetLabBtn}
                      </button>
                    </div>
                  ) : previewUrl ? (
                    <div className="w-full flex flex-col items-center">
                      <img src={previewUrl} className="max-h-[220px] rounded-lg mb-6 shadow-xl border border-white/10" alt="Preview" />
                      {isGenerating ? (
                        <div className="w-full space-y-4 px-4">
                          <div className="flex items-center justify-center gap-3 text-immersive-indigo">
                            <Loader2 className="animate-spin" size={20} />
                            <span className="text-sm font-bold">{statusMessage}</span>
                          </div>
                          <div className={`w-full ${isLight ? 'bg-slate-200' : 'bg-white/5'} h-1.5 rounded-full overflow-hidden`}>
                            <motion.div 
                              className="h-full bg-immersive-indigo shadow-[0_0_10px_rgba(129,140,248,0.5)]"
                              initial={{ width: 0 }}
                              animate={{ width: `${progress}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <div className="flex gap-3">
                          <button 
                            onClick={generateVideo}
                            className="bg-immersive-indigo text-slate-950 px-6 py-3 rounded-xl font-bold text-sm hover:brightness-110 transition-all shadow-md"
                          >
                            {t.videoLab.renderVideoBtn}
                          </button>
                          <button 
                            onClick={() => fileInputRef.current?.click()}
                            className={`px-6 py-3 rounded-xl font-bold text-sm transition-all border ${
                              isLight 
                                ? 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100 shadow-sm' 
                                : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
                            }`}
                          >
                            {t.videoLab.changeImageBtn}
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <>
                      <div className={`w-16 h-16 rounded-full ${
                        isLight ? 'bg-white border-slate-200 text-indigo-600 shadow-sm' : 'bg-slate-900 border-white/5 text-immersive-indigo shadow-inner'
                      } border flex items-center justify-center mb-4`}>
                        <Upload size={24} />
                      </div>
                      <p className={`text-sm font-bold mb-4 ${isLight ? 'text-slate-800' : 'text-white'}`}>{t.videoLab.dropImage}</p>
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className={`px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-md ${
                          isLight 
                            ? 'bg-slate-900 text-white hover:bg-immersive-indigo hover:text-slate-950' 
                            : 'bg-white text-slate-950 hover:bg-immersive-indigo'
                        }`}
                      >
                        {t.videoLab.selectSourceBtn}
                      </button>
                    </>
                  )}
                  <input 
                    type="file" 
                    className="hidden" 
                    ref={fileInputRef} 
                    accept="image/*"
                    onChange={handleFileChange}
                  />
                </div>
                
                {error && (
                  <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-xs font-medium text-center">
                    {error}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className={`relative py-12 z-10 border-t backdrop-blur-md transition-colors duration-300 ${
        isLight ? 'border-slate-200/80 bg-white/70 text-slate-600' : 'border-white/5 bg-slate-950/30 text-immersive-slate'
      }`}>
        <div className="max-w-7xl mx-auto px-6 text-center lg:text-left flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest leading-loose">
            {t.footer.copyright}<br/>
            {t.footer.address}
          </div>
          <div className={`flex items-center gap-10 text-[10px] font-extrabold uppercase tracking-[0.2em] ${
            isLight ? 'text-slate-600' : 'text-immersive-slate'
          }`}>
            <a href="#" className={`transition-colors ${isLight ? 'hover:text-slate-950' : 'hover:text-white'}`}>{t.footer.privacy}</a>
            <a href="#" className={`transition-colors ${isLight ? 'hover:text-slate-950' : 'hover:text-white'}`}>{t.footer.terms}</a>
            <a href="https://wa.me/96522902" className="text-immersive-indigo hover:underline transition-colors">{t.footer.contactSupport}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}


