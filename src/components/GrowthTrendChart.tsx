import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend,
  Area,
  ComposedChart
} from 'recharts';
import { 
  TrendingUp, 
  Eye, 
  UserCheck
} from 'lucide-react';
import { Language, translations } from '../lib/translations';

interface GrowthDataPoint {
  month: string;
  stageKey: 'm1' | 'm2' | 'm3' | 'm4' | 'm5' | 'm6';
  reach: number; // in thousands (e.g. 12 = 12,000)
  conversions: number; // direct qualified inquiries/leads
  cpa: number; // Cost Per Acquisition in OMR
  revenueLift: number; // % revenue lift
}

const RAW_SECTOR_DATA: Record<'retail' | 'ecommerce' | 'b2b', {
  data: GrowthDataPoint[];
  highlightsData: {
    key: 'reach' | 'conversions' | 'cpa' | 'rev';
    value: string;
    change: string;
    isPositive: boolean;
  }[];
}> = {
  retail: {
    data: [
      { month: 'Month 1', stageKey: 'm1', reach: 8.5, conversions: 24, cpa: 6.8, revenueLift: 0 },
      { month: 'Month 2', stageKey: 'm2', reach: 19.2, conversions: 58, cpa: 4.2, revenueLift: 45 },
      { month: 'Month 3', stageKey: 'm3', reach: 38.4, conversions: 112, cpa: 3.1, revenueLift: 110 },
      { month: 'Month 4', stageKey: 'm4', reach: 54.0, conversions: 168, cpa: 2.4, revenueLift: 185 },
      { month: 'Month 5', stageKey: 'm5', reach: 72.5, conversions: 220, cpa: 1.9, revenueLift: 260 },
      { month: 'Month 6', stageKey: 'm6', reach: 96.0, conversions: 295, cpa: 1.6, revenueLift: 340 }
    ],
    highlightsData: [
      { key: 'reach', value: '96,000/mo', change: '+1,029%', isPositive: true },
      { key: 'conversions', value: '295 leads/mo', change: '+1,129%', isPositive: true },
      { key: 'cpa', value: '1.6 OMR', change: '-76.5%', isPositive: true },
      { key: 'rev', value: '+340%', change: 'Validated', isPositive: true }
    ]
  },
  ecommerce: {
    data: [
      { month: 'Month 1', stageKey: 'm1', reach: 12.0, conversions: 35, cpa: 9.5, revenueLift: 0 },
      { month: 'Month 2', stageKey: 'm2', reach: 28.5, conversions: 82, cpa: 5.8, revenueLift: 60 },
      { month: 'Month 3', stageKey: 'm3', reach: 62.0, conversions: 190, cpa: 3.9, revenueLift: 165 },
      { month: 'Month 4', stageKey: 'm4', reach: 88.0, conversions: 290, cpa: 2.8, revenueLift: 275 },
      { month: 'Month 5', stageKey: 'm5', reach: 118.0, conversions: 410, cpa: 2.2, revenueLift: 390 },
      { month: 'Month 6', stageKey: 'm6', reach: 155.0, conversions: 560, cpa: 1.8, revenueLift: 520 }
    ],
    highlightsData: [
      { key: 'reach', value: '155,000/mo', change: '+1,191%', isPositive: true },
      { key: 'conversions', value: '560 orders', change: '+1,500%', isPositive: true },
      { key: 'cpa', value: '1.8 OMR', change: '-81.0%', isPositive: true },
      { key: 'rev', value: '5.8x ROAS', change: 'Consistent', isPositive: true }
    ]
  },
  b2b: {
    data: [
      { month: 'Month 1', stageKey: 'm1', reach: 3.2, conversions: 6, cpa: 28.0, revenueLift: 0 },
      { month: 'Month 2', stageKey: 'm2', reach: 7.5, conversions: 15, cpa: 17.5, revenueLift: 50 },
      { month: 'Month 3', stageKey: 'm3', reach: 14.0, conversions: 32, cpa: 11.2, revenueLift: 125 },
      { month: 'Month 4', stageKey: 'm4', reach: 21.5, conversions: 54, cpa: 8.4, revenueLift: 210 },
      { month: 'Month 5', stageKey: 'm5', reach: 29.0, conversions: 76, cpa: 6.9, revenueLift: 305 },
      { month: 'Month 6', stageKey: 'm6', reach: 38.0, conversions: 104, cpa: 5.5, revenueLift: 410 }
    ],
    highlightsData: [
      { key: 'reach', value: '104 RFQs/mo', change: '+1,633%', isPositive: true },
      { key: 'conversions', value: '38% Win Rate', change: '+220%', isPositive: true },
      { key: 'cpa', value: '5.5 OMR', change: '-80.3%', isPositive: true },
      { key: 'rev', value: '+410%', change: 'Scalable', isPositive: true }
    ]
  }
};

interface GrowthTrendChartProps {
  lang?: Language;
  theme?: 'dark' | 'light';
}

// Custom Tooltip Component for Recharts
const CustomChartTooltip = ({ active, payload, label, lang, theme = 'dark' }: any) => {
  if (active && payload && payload.length) {
    const data: GrowthDataPoint = payload[0].payload;
    const t = translations[lang as Language].growthTrend;
    const stageName = t.timeline[data.stageKey].stage;
    const isLight = theme === 'light';

    return (
      <div className={`${isLight ? 'bg-white/95 border-slate-200 text-slate-900 shadow-xl' : 'bg-slate-950/95 border-white/15 text-white shadow-2xl'} border rounded-xl p-4 backdrop-blur-xl text-xs max-w-xs space-y-2`}>
        <div className={`flex items-center justify-between border-b ${isLight ? 'border-slate-100' : 'border-white/10'} pb-2`}>
          <span className={`font-bold ${isLight ? 'text-slate-900' : 'text-white'} text-sm`}>{label}</span>
          <span className={`text-[10px] font-bold text-immersive-indigo ${isLight ? 'bg-indigo-50 border-indigo-200' : 'bg-indigo-950/80 border-indigo-500/30'} px-2 py-0.5 rounded border`}>
            {stageName}
          </span>
        </div>

        <div className="space-y-1.5 pt-1">
          <div className="flex items-center justify-between gap-4">
            <span className={`flex items-center gap-1.5 ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
              {t.tooltip.reachLabel}
            </span>
            <span className="font-extrabold text-blue-600 dark:text-blue-400">
              {(data.reach * 1000).toLocaleString()} {t.tooltip.unitPeople}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className={`flex items-center gap-1.5 ${isLight ? 'text-slate-600' : 'text-slate-300'}`}>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
              {t.tooltip.conversionsLabel}
            </span>
            <span className="font-extrabold text-emerald-600 dark:text-emerald-400">
              {data.conversions} {t.tooltip.unitLeads}
            </span>
          </div>

          <div className="flex items-center justify-between gap-4">
            <span className={`flex items-center gap-1.5 ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
              {t.tooltip.cpaLabel}
            </span>
            <span className="font-bold text-amber-600 dark:text-amber-400">
              {data.cpa} {t.tooltip.unitOmr}
            </span>
          </div>

          <div className={`flex items-center justify-between gap-4 border-t ${isLight ? 'border-slate-100 text-slate-500' : 'border-white/5 text-slate-400'} pt-1.5 mt-1`}>
            <span>{t.tooltip.revenueLiftLabel}</span>
            <span className={`font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>+{data.revenueLift}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export const GrowthTrendChart: React.FC<GrowthTrendChartProps> = ({ lang = 'en', theme = 'dark' }) => {
  const [selectedSector, setSelectedSector] = useState<'retail' | 'ecommerce' | 'b2b'>('retail');
  const [activeMetric, setActiveMetric] = useState<'both' | 'reach' | 'conversions'>('both');

  const t = translations[lang].growthTrend;
  const sectorInfo = t.sectors[selectedSector];
  const sectorRaw = RAW_SECTOR_DATA[selectedSector];
  const isLight = theme === 'light';

  return (
    <section id="growth-trend" className="relative py-20 z-10 px-6 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[160px] pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-10 right-1/4 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-6"
        >
          <div>
            <div className="flex items-center gap-2 text-[10px] font-extrabold text-immersive-indigo uppercase tracking-[0.3em] mb-3">
              <TrendingUp size={14} className="text-immersive-indigo" />
              <span>{t.badge}</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight main-title-gradient leading-[1.15]">
              {t.title}
            </h2>
            <p className="text-sm md:text-base text-immersive-slate mt-3 max-w-2xl leading-relaxed">
              {t.subtitle}
            </p>
          </div>

          {/* Sector Selector Tabs */}
          <div className={`flex flex-wrap items-center gap-2 ${isLight ? 'bg-white/90 border-slate-200 shadow-sm' : 'bg-slate-900/80 border-white/10'} border p-1.5 rounded-2xl backdrop-blur-md self-start lg:self-auto`}>
            {(['retail', 'ecommerce', 'b2b'] as const).map((key) => {
              const item = t.sectors[key];
              const isActive = selectedSector === key;
              return (
                <button
                  key={key}
                  onClick={() => setSelectedSector(key)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive 
                      ? 'bg-immersive-indigo text-slate-950 shadow-[0_0_15px_rgba(129,140,248,0.4)]' 
                      : isLight 
                        ? 'text-slate-600 hover:text-slate-950 hover:bg-slate-100' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Main Chart Container Card */}
        <motion.div 
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.21, 0.47, 0.32, 0.98] }}
          className={`${isLight ? 'bg-white/90 border-slate-200 shadow-[0_12px_40px_rgba(0,0,0,0.06)] text-slate-900' : 'bg-slate-900/70 border-white/10 shadow-2xl text-white'} border rounded-3xl p-6 sm:p-8 backdrop-blur-xl relative overflow-hidden`}
        >
          {/* Top Bar inside Card: Description + Metric Toggle Filter */}
          <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8 pb-6 border-b ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <h3 className={`text-lg font-bold ${isLight ? 'text-slate-900' : 'text-white'}`}>{sectorInfo.name} {t.curveSuffix}</h3>
              </div>
              <p className={`text-xs ${isLight ? 'text-slate-600' : 'text-immersive-slate'} mt-1`}>{sectorInfo.description}</p>
            </div>

            {/* Metric Display Filters */}
            <div className="flex items-center gap-2 text-xs">
              <span className={`text-[11px] ${isLight ? 'text-slate-500' : 'text-slate-400'} hidden sm:inline`}>{t.highlightLabel}</span>
              <button
                onClick={() => setActiveMetric('both')}
                className={`px-3 py-1.5 rounded-lg font-bold transition-all ${
                  activeMetric === 'both'
                    ? isLight ? 'bg-slate-900 text-white shadow-sm' : 'bg-white/15 text-white border border-white/20'
                    : isLight ? 'text-slate-600 hover:text-slate-900 hover:bg-slate-100' : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {t.metrics.all}
              </button>
              <button
                onClick={() => setActiveMetric('reach')}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  activeMetric === 'reach'
                    ? isLight ? 'bg-blue-50 text-blue-700 border border-blue-200' : 'bg-blue-600/30 text-blue-300 border border-blue-500/40'
                    : isLight ? 'text-slate-600 hover:text-blue-700' : 'text-slate-400 hover:text-blue-300'
                }`}
              >
                <Eye size={12} className="text-blue-500" />
                <span>{t.metrics.reach}</span>
              </button>
              <button
                onClick={() => setActiveMetric('conversions')}
                className={`px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-all ${
                  activeMetric === 'conversions'
                    ? isLight ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                    : isLight ? 'text-slate-600 hover:text-emerald-700' : 'text-slate-400 hover:text-emerald-300'
                }`}
              >
                <UserCheck size={12} className="text-emerald-500" />
                <span>{t.metrics.conversions}</span>
              </button>
            </div>
          </div>

          {/* Recharts Component Container */}
          <div className="w-full h-[360px] sm:h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart
                data={sectorRaw.data}
                margin={{ top: 20, right: 30, left: 10, bottom: 20 }}
              >
                <defs>
                  {/* Gradient for Reach Area */}
                  <linearGradient id="reachGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={isLight ? 0.2 : 0.35} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.0} />
                  </linearGradient>
                  {/* Gradient for Conversions Area */}
                  <linearGradient id="conversionGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={isLight ? 0.25 : 0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>

                <CartesianGrid 
                  strokeDasharray="3 3" 
                  stroke={isLight ? "rgba(15, 23, 42, 0.08)" : "rgba(255,255,255,0.06)"} 
                  vertical={false} 
                />
                
                <XAxis 
                  dataKey="month" 
                  stroke={isLight ? "#475569" : "#94a3b8"} 
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: isLight ? 'rgba(15, 23, 42, 0.15)' : 'rgba(255,255,255,0.1)' }}
                  dy={10}
                />
                
                {/* Left YAxis for Reach (k) */}
                <YAxis 
                  yAxisId="left"
                  stroke={isLight ? "#2563eb" : "#60a5fa"}
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: isLight ? 'rgba(15, 23, 42, 0.15)' : 'rgba(255,255,255,0.1)' }}
                  tickFormatter={(val) => `${val}k`}
                  domain={[0, 'auto']}
                />

                {/* Right YAxis for Conversions (leads) */}
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  stroke={isLight ? "#059669" : "#34d399"}
                  fontSize={11}
                  tickLine={false}
                  axisLine={{ stroke: isLight ? 'rgba(15, 23, 42, 0.15)' : 'rgba(255,255,255,0.1)' }}
                  tickFormatter={(val) => `${val}`}
                  domain={[0, 'auto']}
                />

                <Tooltip content={<CustomChartTooltip lang={lang} theme={theme} />} />

                <Legend 
                  verticalAlign="top" 
                  align="right"
                  wrapperStyle={{ paddingBottom: '20px', fontSize: '12px' }}
                  formatter={(value) => (
                    <span className={`${isLight ? 'text-slate-800' : 'text-slate-300'} font-semibold`}>{value}</span>
                  )}
                />

                {/* Area Backgrounds */}
                {(activeMetric === 'both' || activeMetric === 'reach') && (
                  <Area
                    yAxisId="left"
                    type="monotone"
                    dataKey="reach"
                    name={t.chartLegend.reach}
                    fill="url(#reachGradient)"
                    stroke="none"
                  />
                )}

                {(activeMetric === 'both' || activeMetric === 'conversions') && (
                  <Area
                    yAxisId="right"
                    type="monotone"
                    dataKey="conversions"
                    name={t.chartLegend.conversions}
                    fill="url(#conversionGradient)"
                    stroke="none"
                  />
                )}

                {/* Line: Audience Reach */}
                {(activeMetric === 'both' || activeMetric === 'reach') && (
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="reach"
                    name={t.chartLegend.reach}
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: isLight ? '#ffffff' : '#1e3a8a', stroke: '#3b82f6', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 8, fill: '#3b82f6', stroke: '#ffffff', strokeWidth: 2 }}
                  />
                )}

                {/* Line: Conversions */}
                {(activeMetric === 'both' || activeMetric === 'conversions') && (
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="conversions"
                    name={t.chartLegend.conversions}
                    stroke="#10b981"
                    strokeWidth={3}
                    dot={{ fill: isLight ? '#ffffff' : '#064e3b', stroke: '#10b981', strokeWidth: 2, r: 5 }}
                    activeDot={{ r: 8, fill: '#10b981', stroke: '#ffffff', strokeWidth: 2 }}
                  />
                )}
              </ComposedChart>
            </ResponsiveContainer>
          </div>

          {/* 6 Stage Timeline Pills */}
          <div className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mt-6 pt-6 border-t ${isLight ? 'border-slate-200' : 'border-white/10'}`}>
            {sectorRaw.data.map((item, idx) => {
              const stageName = t.timeline[item.stageKey].stage;
              const monthLabel = lang === 'ar' ? `الشهر ${idx + 1}` : item.month;
              return (
                <div 
                  key={idx} 
                  className={`${isLight ? 'bg-slate-50/80 border-slate-200 text-slate-800' : 'bg-slate-950/60 border-white/5 text-white'} border rounded-xl p-3 text-center transition-colors hover:border-immersive-indigo/40`}
                >
                  <span className="text-[10px] font-bold text-immersive-indigo block uppercase tracking-wider">
                    {monthLabel}
                  </span>
                  <span className={`text-xs font-semibold ${isLight ? 'text-slate-800' : 'text-white'} mt-1 block truncate`}>
                    {stageName}
                  </span>
                  <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold mt-1 block">
                    +{item.revenueLift}% {lang === 'ar' ? 'نمو' : 'Rev'}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Highlights KPI Cards Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {sectorRaw.highlightsData.map((highlight, hIdx) => {
              const labelText = (t.highlights as any)[selectedSector]?.[highlight.key] || highlight.key;
              return (
                <div 
                  key={hIdx}
                  className={`${isLight ? 'bg-slate-50/90 border-slate-200 text-slate-900 shadow-sm' : 'bg-slate-950/70 border-white/5 text-white'} border rounded-2xl p-4 flex flex-col justify-between`}
                >
                  <span className={`text-[10px] font-bold ${isLight ? 'text-slate-600' : 'text-slate-400'} uppercase tracking-widest`}>
                    {labelText}
                  </span>
                  <div className="flex items-baseline justify-between mt-2">
                    <span className={`text-xl sm:text-2xl font-extrabold ${isLight ? 'text-slate-900' : 'text-white'}`}>
                      {highlight.value}
                    </span>
                    <span className={`text-xs font-bold ${isLight ? 'text-emerald-700 bg-emerald-50 border-emerald-200' : 'text-emerald-400 bg-emerald-950/60 border-emerald-500/30'} px-2 py-0.5 rounded border`}>
                      {highlight.change}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

