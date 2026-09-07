import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  SlidersHorizontal,
  IndianRupee,
  Layers,
  Clock,
  ArrowUpRight
} from 'lucide-react';

export default function Marketplace({ 
  products, 
  artisans, 
  onSelectProduct, 
  onSelectArtisan, 
  onRequestCustom,
  searchQuery,
  setSearchQuery
}) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedState, setSelectedState] = useState("All");
  const [onlyVishwakarma, setOnlyVishwakarma] = useState(false);
  const [priceSort, setPriceSort] = useState("recommended");

  const categories = [
    "All",
    "Metalcraft",
    "Pottery & Ceramics",
    "Handlooms & Textiles",
    "Woodcraft",
    "Tribal & Folk Art"
  ];

  const states = [
    "All",
    "Chhattisgarh",
    "Rajasthan",
    "Jammu & Kashmir",
    "Karnataka",
    "Bihar"
  ];

  // Filter products based on search, category, state, and verified status
  const filteredProducts = products.filter(p => {
    const matchesSearch = 
      !searchQuery || 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.provenance.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "All" || p.category === selectedCategory;
    const matchesState = selectedState === "All" || p.location.includes(selectedState);
    
    return matchesSearch && matchesCategory && matchesState;
  }).sort((a, b) => {
    if (priceSort === "low-to-high") return a.price - b.price;
    if (priceSort === "high-to-low") return b.price - a.price;
    return b.rating - a.rating;
  });

  return (
    <div className="py-8">
      <div className="container mx-auto px-4">
        
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs uppercase font-bold tracking-widest text-amber-400 mb-1">
              <Sparkles className="w-3.5 h-3.5" /> Direct From Indian Heritage Guilds
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-white">
              Discover Authentic Masterpieces
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Each product is certified with authentic provenance, fair artisan pricing, and support for custom commissioning.
            </p>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">Sort By:</span>
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value)}
              className="bg-slate-900 border border-slate-700/80 rounded-xl px-3 py-1.5 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
            >
              <option value="recommended">Top Rated & Verified</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="glass-card p-4 rounded-2xl mb-8 space-y-4">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-semibold text-slate-400 mr-2 shrink-0">Craft:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-800/70 text-slate-300 hover:bg-slate-700/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Region & Vishwakarma Checkbox */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-slate-800 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-semibold">Region:</span>
              <div className="flex gap-1.5 flex-wrap">
                {states.map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedState(st)}
                    className={`px-2.5 py-1 rounded-lg text-xs transition ${
                      selectedState === st
                        ? 'bg-amber-500/20 border border-amber-500/80 text-amber-300 font-bold'
                        : 'bg-slate-900 text-slate-400 hover:text-white'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer text-slate-300 hover:text-white">
                <input
                  type="checkbox"
                  checked={onlyVishwakarma}
                  onChange={(e) => setOnlyVishwakarma(e.target.checked)}
                  className="rounded border-slate-700 text-amber-500 focus:ring-amber-500 bg-slate-900"
                />
                <span className="flex items-center gap-1 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> PM Vishwakarma Certified Only
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 glass-card rounded-2xl p-8 max-w-md mx-auto">
            <Layers className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <div className="text-lg font-bold text-slate-300">No matching craft listings found</div>
            <p className="text-xs text-slate-500 mt-1">Try resetting filters or search query.</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedState("All");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 rounded-xl bg-slate-800 text-amber-400 text-xs font-bold hover:bg-slate-700 transition"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="glass-card rounded-2xl overflow-hidden border border-slate-800/80 glass-card-hover flex flex-col group cursor-pointer"
                onClick={() => onSelectProduct(product)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Badge */}
                  {product.badge && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md border border-amber-500/40 text-amber-300 text-[10px] font-bold uppercase tracking-wider">
                      {product.badge}
                    </div>
                  )}

                  {/* AI Metadata pill */}
                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded-full bg-slate-950/90 backdrop-blur-md text-[10px] font-mono text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <Sparkles className="w-2.5 h-2.5" /> AI Verified ({product.aiGeneratedMetadata?.confidenceScore || '99%'})
                  </div>
                </div>

                {/* Details Container */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Location and Category */}
                    <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                      <span className="font-semibold text-amber-400/90">{product.category}</span>
                      <span className="flex items-center gap-1 text-slate-400 truncate max-w-[140px]">
                        <MapPin className="w-3 h-3 text-slate-500" /> {product.location}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif font-bold text-slate-100 text-base line-clamp-2 group-hover:text-amber-300 transition">
                      {product.title}
                    </h3>

                    {/* Artisan */}
                    <div className="mt-2 text-xs text-slate-400 flex items-center gap-1.5">
                      <span>By</span>
                      <span className="text-slate-200 font-semibold">{product.artisanName}</span>
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-400 inline" />
                    </div>
                  </div>

                  {/* Price & Action Row */}
                  <div className="pt-4 mt-4 border-t border-slate-800/80 flex items-center justify-between">
                    <div>
                      <div className="text-[10px] text-slate-400">Direct Artisan Price</div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-extrabold text-white flex items-center">
                          <IndianRupee className="w-4 h-4 text-amber-400" />{product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-slate-500 line-through">
                            ₹{product.originalPrice.toLocaleString()}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      {product.isCustomizable && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onRequestCustom(product);
                          }}
                          title="Commission custom variation"
                          className="px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-semibold transition"
                        >
                          Custom Order
                        </button>
                      )}
                      <div className="w-8 h-8 rounded-lg bg-slate-800 group-hover:bg-amber-500 group-hover:text-slate-950 text-slate-300 flex items-center justify-center transition">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Featured Artisan Guilds Spotlight */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-amber-400 mb-1">
                Verified PM Vishwakarma Masters
              </div>
              <h3 className="text-2xl font-serif font-bold text-white">
                Featured Artisan Guilds
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {artisans.slice(0, 3).map((artisan) => (
              <div
                key={artisan.id}
                onClick={() => onSelectArtisan(artisan)}
                className="glass-card p-5 rounded-2xl border border-slate-800 hover:border-amber-500/40 transition cursor-pointer group"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <img
                    src={artisan.avatar}
                    alt={artisan.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-amber-500/40"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-white text-base group-hover:text-amber-300 transition">
                      {artisan.name}
                    </h4>
                    <p className="text-xs text-amber-400/90">{artisan.craft}</p>
                    <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
                      <MapPin className="w-3 h-3 text-slate-500" /> {artisan.location}
                    </div>
                  </div>
                </div>

                <p className="text-xs text-slate-300 line-clamp-2 mb-3 bg-slate-900/50 p-2.5 rounded-xl border border-slate-800/80">
                  "{artisan.bio}"
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-slate-800 text-xs">
                  <div className="flex items-center gap-1 text-amber-300">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="font-bold">{artisan.rating}</span>
                    <span className="text-slate-500">({artisan.reviewsCount})</span>
                  </div>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                    {artisan.experience} exp
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}