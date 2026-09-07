import React from 'react';
import { Sparkles, ShoppingBag, Store, Search, Award, Presentation, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Navbar({ 
  currentView, 
  setCurrentView, 
  onOpenDeck, 
  onOpenAICatalog, 
  cartCount,
  searchQuery,
  setSearchQuery
}) {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 backdrop-blur-xl">
      {/* Top Notification / Vishwakarma Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-amber-900 to-amber-950 border-b border-amber-500/20 px-4 py-1.5 text-xs text-amber-200 flex items-center justify-between">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              <ShieldCheck className="w-3 h-3 mr-1 text-amber-400" /> PM Vishwakarma Aligned
            </span>
            <span className="hidden sm:inline text-amber-300/80">Empowering 30 Lakh+ certified artisans with AI-powered commerce.</span>
          </div>
          <button 
            onClick={onOpenDeck}
            className="flex items-center gap-1.5 text-amber-300 hover:text-white font-medium transition text-xs group"
          >
            <span>Team Obsidians • Hack Summit 7.0 Pitch Deck</span>
            <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="container mx-auto px-4 py-3.5 flex items-center justify-between gap-4">
        {/* Logo */}
        <div 
          onClick={() => setCurrentView('marketplace')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 flex items-center justify-center shadow-lg shadow-amber-600/30 group-hover:scale-105 transition-transform">
            <span className="font-serif text-2xl font-black text-slate-950">क</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-2xl font-bold tracking-wider text-white">KARIGAR</span>
              <span className="text-[10px] uppercase font-bold tracking-widest px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">AI 2.0</span>
            </div>
            <p className="text-[10px] tracking-wide text-slate-400 hidden sm:block">Where Skill Meets Opportunity</p>
          </div>
        </div>

        {/* Global Semantic Search Bar */}
        <div className="flex-1 max-w-md hidden md:block">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Semantic search (e.g., 'Hand-carved rosewood desk', 'Bastar brass diya')..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900/80 border border-slate-700/60 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 transition"
            />
          </div>
        </div>

        {/* Action Toggles & CTAs */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* AI Catalog Generator Button */}
          <button
            onClick={onOpenAICatalog}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-bold text-xs sm:text-sm shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition transform active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-slate-950 fill-slate-950 animate-spin" style={{ animationDuration: '6s' }} />
            <span className="hidden sm:inline">AI Catalog Engine</span>
            <span className="sm:hidden">AI Studio</span>
          </button>

          {/* View Switcher: Buyer Marketplace vs Artisan Studio */}
          <div className="flex p-1 bg-slate-900/90 rounded-xl border border-slate-800">
            <button
              onClick={() => setCurrentView('marketplace')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                currentView === 'marketplace'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Marketplace</span>
            </button>
            <button
              onClick={() => setCurrentView('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                currentView === 'dashboard'
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Store className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Karigar Studio</span>
            </button>
          </div>

          {/* Pitch Deck presentation trigger */}
          <button
            onClick={onOpenDeck}
            title="View Hack Summit 7.0 Pitch Deck"
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700/60 transition"
          >
            <Presentation className="w-4 h-4" />
          </button>
        </div>
      </div>
    </header>
  );
}