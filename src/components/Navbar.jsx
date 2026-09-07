import React from 'react';
import { Sparkles, ShoppingBag, Store, Search, ShieldCheck, ChevronRight, Compass, Scroll } from 'lucide-react';

export default function Navbar({ 
  currentView, 
  setCurrentView, 
  onOpenDeck, 
  onOpenAICatalog, 
  searchQuery,
  setSearchQuery
}) {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#130F0A] border-b-2 border-[#382C1E] shadow-2xl">
      {/* Top Heritage Notice / Guild Seal Banner */}
      <div className="bg-gradient-to-r from-[#1C140C] via-[#2A1D11] to-[#1C140C] border-b border-[#3D2E1E] px-4 py-1.5 text-xs text-[#E0CDB2]">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-[#BC5434]/20 text-[#E88A6E] border border-[#BC5434]/50 tracking-wider">
              <ShieldCheck className="w-3 h-3 mr-1 text-[#E0B354]" /> PM VISHWAKARMA CERTIFIED
            </span>
            <span className="hidden sm:inline text-[#C4B394] font-serif text-[11px] tracking-wide">
              Empowering India's 30 Lakh+ Hereditary Master Craftsmen With Sovereign AI Commerce.
            </span>
          </div>
          <button 
            onClick={onOpenDeck}
            className="flex items-center gap-1 text-[#DDB158] hover:text-[#FFF5DC] font-serif font-bold text-xs tracking-wider transition group"
          >
            <span>Team Obsidians • Hack Summit 7.0 Dossier</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Main Artisan Header */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Ornate Brand Emblem */}
        <div 
          onClick={() => setCurrentView('marketplace')}
          className="flex items-center gap-3.5 cursor-pointer group"
        >
          <div className="relative w-11 h-11 rounded-lg bg-gradient-to-br from-[#8C682A] via-[#C99A45] to-[#543822] p-0.5 shadow-lg shadow-black/80 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-[#18130E] rounded flex items-center justify-center border border-[#E0B354]/40">
              <span className="font-display text-2xl font-black text-[#DDB158] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">क</span>
            </div>
            {/* Miniature Wax Rivet */}
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#BC5434] border border-[#E0B354]" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-extrabold tracking-widest text-[#F5EEDB] drop-shadow">KARIGAR</span>
              <span className="text-[10px] uppercase font-mono font-bold tracking-widest px-1.5 py-0.5 rounded bg-[#382C1E] text-[#DDB158] border border-[#5C4A37]">
                GUILD V2.0
              </span>
            </div>
            <p className="text-[10px] tracking-widest uppercase font-mono text-[#A8967D] hidden sm:block">
              Where Ancient Skill Meets Opportunity
            </p>
          </div>
        </div>

        {/* Chiseled Antique Search Bar */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 text-[#8C7A65] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search ancient crafts (e.g. 'Bastar brass diya', 'Jaipur blue pottery')..."
              className="w-full pl-10 pr-4 py-2 bg-[#1A140E] border-2 border-[#3D3020] rounded-lg text-xs sm:text-sm text-[#F0E6D5] placeholder-[#786650] focus:outline-none focus:border-[#C99A45] focus:ring-1 focus:ring-[#C99A45]/40 transition font-sans"
            />
          </div>
        </div>

        {/* Action Badges & Navigation Modes */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* AI Blueprint Forge Button */}
          <button
            onClick={onOpenAICatalog}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gradient-to-r from-[#C99A45] via-[#DDB158] to-[#9E732B] hover:brightness-110 text-[#120D08] font-serif font-extrabold text-xs sm:text-sm shadow-lg shadow-black/60 border border-[#FFF0C8]/30 transition transform active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-[#120D08] fill-[#120D08]" />
            <span className="hidden sm:inline">AI Catalog Forge</span>
            <span className="sm:hidden">Forge</span>
          </button>

          {/* Stamped Toggle: Patron Marketplace vs Karigar Workshop */}
          <div className="flex p-1 bg-[#1A140E] rounded-lg border border-[#382C1E]">
            <button
              onClick={() => setCurrentView('marketplace')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-serif font-bold transition ${
                currentView === 'marketplace'
                  ? 'bg-[#C99A45] text-[#120D08] shadow-sm'
                  : 'text-[#A8967D] hover:text-[#F5EEDB]'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Guild Bazaar</span>
            </button>
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-serif font-bold transition ${
                currentView === 'dashboard'
                  ? 'bg-[#C99A45] text-[#120D08] shadow-sm'
                  : 'text-[#A8967D] hover:text-[#F5EEDB]'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Artisan Forge</span>
            </button>
          </div>

          {/* Pitch Deck Archival Dossier */}
          <button
            onClick={onOpenDeck}
            title="Inspect Hack Summit 7.0 Dossier"
            className="p-2 rounded-lg bg-[#221B14] hover:bg-[#2F241A] text-[#DDB158] border border-[#4A3926] transition"
          >
            <Scroll className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}