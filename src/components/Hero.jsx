import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Layers, TrendingUp, Search } from 'lucide-react';
import { HACKATHON_INFO } from '../data/mockData';

export default function Hero({ onExplore, onOpenAICatalog, onOpenDeck, setSearchQuery }) {
  const trendingSearches = [
    "Dhokra Lost-Wax Art",
    "Jaipur Blue Pottery",
    "Pure Cashmere Pashmina",
    "Mysore Rosewood",
    "Bidriware Silver"
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-16 md:pb-24 border-b border-white/5">
      {/* Background Decorative Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-96 bg-gradient-to-b from-amber-600/15 via-orange-600/5 to-transparent blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-1/4 right-5 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-5 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-4">
        {/* Pitch Badge */}
        <div className="flex justify-center mb-6">
          <div 
            onClick={onOpenDeck}
            className="cursor-pointer inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-amber-500/30 hover:border-amber-400 text-xs text-amber-300 shadow-lg shadow-amber-500/10 transition group"
          >
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
            </span>
            <span className="font-semibold">{HACKATHON_INFO.eventName}</span>
            <span className="text-slate-500">•</span>
            <span className="text-slate-300 group-hover:text-white transition">By {HACKATHON_INFO.teamName}</span>
            <ArrowRight className="w-3.5 h-3.5 text-amber-400 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Main Headline */}
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-extrabold tracking-tight text-white leading-[1.15]">
            Bridging India's Master Artisans with <br className="hidden sm:inline" />
            <span className="gold-gradient-text">AI-Powered Commerce</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg md:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            Karigar digitizes not just listings, but the <strong className="text-amber-300 font-semibold">entire business behind the skill</strong>. Turn a photo into a nationwide digital storefront in under 60 seconds.
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenAICatalog}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm sm:text-base shadow-xl shadow-amber-500/25 transition transform active:scale-95"
            >
              <Sparkles className="w-5 h-5 fill-slate-950" />
              <span>Try AI Instant Onboarding</span>
              <span className="px-2 py-0.5 rounded bg-black/20 text-xs font-mono">&lt;60s</span>
            </button>

            <button
              onClick={onExplore}
              className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-white border border-slate-700/80 font-semibold text-sm sm:text-base transition"
            >
              <span>Explore Marketplace</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Quick Search Tags */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400">
            <span className="flex items-center gap-1 text-slate-500 font-medium">
              <Search className="w-3 h-3" /> Trending Crafts:
            </span>
            {trendingSearches.map((tag, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSearchQuery(tag);
                  onExplore();
                }}
                className="px-2.5 py-1 rounded-lg bg-slate-800/60 hover:bg-slate-700/80 text-slate-300 hover:text-amber-300 border border-slate-700/50 transition"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Live Macro Market Stats Grid (From Pitch Deck Slide 7) */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {HACKATHON_INFO.marketStats.map((stat, i) => (
            <div key={i} className="glass-card p-4 sm:p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-amber-500/30 transition">
              <div className="text-2xl sm:text-3xl font-extrabold text-amber-400 font-mono tracking-tight">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-slate-200 mt-1">
                {stat.label}
              </div>
              <div className="text-[10px] text-slate-500 mt-1 flex items-center gap-1">
                <span>Source:</span> {stat.source}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}