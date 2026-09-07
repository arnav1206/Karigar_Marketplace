import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Flame, Compass, Search, Award } from 'lucide-react';
import { HACKATHON_INFO } from '../data/mockData';

export default function Hero({ onExplore, onOpenAICatalog, onOpenDeck, setSearchQuery }) {
  const trendingSearches = [
    "Dhokra Lost-Wax Casting",
    "Jaipur Egyptian Glaze",
    "Pashmina Sozni Embroidery",
    "Mysuru Rosewood Marquetry",
    "Bahmani Bidri Silver Inlay"
  ];

  return (
    <section className="relative overflow-hidden pt-8 pb-16 md:pt-14 md:pb-22 border-b-2 border-[#382C1E]">
      {/* Antique Warm Vignette Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-6xl h-96 bg-gradient-to-b from-[#C99A45]/10 via-[#BC5434]/5 to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="container mx-auto px-4">
        {/* Stamped Archival Proclamation Badge */}
        <div className="flex justify-center mb-6">
          <div 
            onClick={onOpenDeck}
            className="cursor-pointer inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#18130E] border-2 border-[#5C452C] hover:border-[#C99A45] text-xs text-[#E0CDB2] shadow-xl transition group"
          >
            <span className="w-2 h-2 rounded-full bg-[#BC5434] shadow-[0_0_8px_#BC5434]" />
            <span className="font-mono uppercase tracking-widest text-[11px] font-bold text-[#DDB158]">
              {HACKATHON_INFO.eventName}
            </span>
            <span className="text-[#5C452C]">•</span>
            <span className="font-serif tracking-wide group-hover:text-white transition">
              By {HACKATHON_INFO.teamName} (Open Innovation)
            </span>
            <ArrowRight className="w-3.5 h-3.5 text-[#DDB158] group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Grand Heritage Headline */}
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-block text-xs font-mono uppercase tracking-[0.25em] text-[#BC5434] font-bold">
            ~ HEREDITARY CRAFTSMANSHIP OF BHARAT ~
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-black tracking-tight text-[#F7EFE1] leading-[1.18] drop-shadow-md">
            The Master Artisan's Ledger <br className="hidden sm:inline" />
            <span className="antique-gold-text">Forged With Sovereign AI</span>
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#C8B8A0] max-w-2xl mx-auto font-serif leading-relaxed">
            Karigar does not merely digitize a listing — it <strong className="text-[#DDB158] font-bold">digitizes the master workshop behind the craft</strong>. Transform a single photograph into an authentic nationwide storefront in under sixty seconds.
          </p>

          {/* Rugged Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onOpenAICatalog}
              className="flex items-center gap-2.5 px-6 py-3.5 rounded-lg bg-gradient-to-r from-[#C99A45] via-[#DDB158] to-[#9E732B] hover:brightness-110 text-[#120D08] font-serif font-black text-sm sm:text-base shadow-2xl shadow-black/80 border border-[#FFE7A8]/40 transition transform active:scale-95"
            >
              <Flame className="w-5 h-5 fill-[#120D08]" />
              <span>Launch AI Onboarding Forge</span>
              <span className="px-2 py-0.5 rounded bg-black/25 text-[11px] font-mono font-bold text-[#FFF5DC]">&lt;60s</span>
            </button>

            <button
              onClick={onExplore}
              className="flex items-center gap-2 px-6 py-3.5 rounded-lg bg-[#1D160F] hover:bg-[#281F15] text-[#E0CDB2] hover:text-white border-2 border-[#4A3926] font-serif font-bold text-sm sm:text-base transition shadow-lg"
            >
              <Compass className="w-4 h-4 text-[#C99A45]" />
              <span>Browse Certified Guilds</span>
            </button>
          </div>

          {/* Weathered Search Tags */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="text-[#8C7A65] font-serif flex items-center gap-1 mr-1">
              <Search className="w-3.5 h-3.5 text-[#BC5434]" /> Venerated Trades:
            </span>
            {trendingSearches.map((tag, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setSearchQuery(tag);
                  onExplore();
                }}
                className="px-2.5 py-1 rounded bg-[#1B140E] hover:bg-[#281D14] text-[#C4B394] hover:text-[#DDB158] border border-[#3E3020] transition font-sans text-xs"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Engraved Antique Brass Stats Plaques (From Slide 7) */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
          {HACKATHON_INFO.marketStats.map((stat, i) => (
            <div 
              key={i} 
              className="brass-plaque rivet-corner p-4 sm:p-5 rounded-lg border-2 border-[#8C682A] relative text-center group hover:border-[#DDB158] transition"
            >
              <div className="text-2xl sm:text-3xl font-black font-mono text-[#F5E1B5] tracking-tight drop-shadow">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm font-serif font-bold text-[#D9C4A6] mt-1">
                {stat.label}
              </div>
              <div className="text-[10px] font-mono text-[#8C7A65] mt-1 tracking-wide">
                Ref: {stat.source}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}