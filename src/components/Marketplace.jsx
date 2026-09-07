import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  IndianRupee, 
  Clock, 
  ArrowUpRight, 
  Flame, 
  Scroll 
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
    <div className="py-12">
      <div className="container mx-auto px-4">
        
        {/* Marketplace Section Proclamation */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 pb-6 border-b-2 border-[#382C1E]">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-[#C99A45] mb-1 font-bold">
              <Scroll className="w-3.5 h-3.5 text-[#BC5434]" /> Certified National Artisan Registry
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#F5EEDB]">
              Authentic Indian Masterworks
            </h2>
            <p className="text-sm font-serif text-[#C4B394] mt-1 max-w-xl">
              Each artifact carries certified geographic provenance, zero middleman exploitation, and an immutable PM Vishwakarma heritage ledger.
            </p>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase text-[#A8967D]">Order By:</span>
            <select
              value={priceSort}
              onChange={(e) => setPriceSort(e.target.value)}
              className="bg-[#1C150E] border-2 border-[#3D3020] rounded px-3 py-1.5 text-xs text-[#E8DFD3] focus:outline-none focus:border-[#C99A45] font-serif"
            >
              <option value="recommended">Venerated & Certified First</option>
              <option value="low-to-high">Tribute: Modest to High</option>
              <option value="high-to-low">Tribute: High to Modest</option>
            </select>
          </div>
        </div>

        {/* Handcrafted Filtering Board */}
        <div className="rugged-panel p-5 rounded-lg mb-10 space-y-4">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-mono uppercase text-[#8C7A65] mr-2 shrink-0">Trade:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-serif font-bold transition shrink-0 ${
                  selectedCategory === cat
                    ? 'bg-[#C99A45] text-[#120D08] shadow'
                    : 'bg-[#221B13] text-[#C4B394] hover:bg-[#2C2218] border border-[#3D3020]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Region Tabs & PM Vishwakarma Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#382C1E] text-xs">
            <div className="flex items-center gap-2">
              <span className="text-[#8C7A65] font-mono uppercase">Province:</span>
              <div className="flex gap-1.5 flex-wrap">
                {states.map((st) => (
                  <button
                    key={st}
                    onClick={() => setSelectedState(st)}
                    className={`px-2.5 py-1 rounded text-xs font-sans transition ${
                      selectedState === st
                        ? 'bg-[#BC5434] text-[#FFF5DC] font-bold'
                        : 'bg-[#18120B] text-[#A8967D] hover:text-[#F5EEDB] border border-[#332517]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="flex items-center gap-2 cursor-pointer text-[#C4B394] hover:text-white">
                <input
                  type="checkbox"
                  checked={onlyVishwakarma}
                  onChange={(e) => setOnlyVishwakarma(e.target.checked)}
                  className="rounded border-[#5C452C] text-[#C99A45] focus:ring-[#C99A45] bg-[#120D08]"
                />
                <span className="flex items-center gap-1 font-serif font-bold text-xs">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C99A45]" /> Only PM Vishwakarma Certified
                </span>
              </label>
            </div>
          </div>
        </div>

        {/* Product Specimen Cards Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 rugged-card rounded-lg p-8 max-w-md mx-auto">
            <div className="text-lg font-serif font-bold text-[#DDB158]">No Masterworks in this Ledger</div>
            <p className="text-xs text-[#8C7A65] font-sans mt-1">Adjust your province, trade, or search query.</p>
            <button
              onClick={() => {
                setSelectedCategory("All");
                setSelectedState("All");
                setSearchQuery("");
              }}
              className="mt-4 px-4 py-2 rounded bg-[#2A1F13] text-[#DDB158] text-xs font-serif font-bold border border-[#5C452C] hover:bg-[#382A1B] transition"
            >
              Reset All Ledgers
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="rugged-card rounded-lg overflow-hidden border-2 border-[#382C1E] flex flex-col group cursor-pointer"
                onClick={() => onSelectProduct(product)}
              >
                {/* Specimen Frame Image */}
                <div className="relative aspect-[4/3] bg-[#0A0805] overflow-hidden border-b-2 border-[#382C1E]">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 sepia-[0.1]"
                  />
                  {/* Stamped Badge */}
                  {product.badge && (
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#15100B]/90 border border-[#C99A45] text-[#DDB158] text-[10px] font-mono font-bold uppercase tracking-wider shadow">
                      {product.badge}
                    </div>
                  )}

                  {/* Provenance Stamp */}
                  <div className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-[#120E0A]/90 text-[10px] font-mono text-[#DDB158] border border-[#5C452C] flex items-center gap-1 shadow">
                    <ShieldCheck className="w-3 h-3 text-[#BC5434]" /> {product.guildStamp || 'PMV VERIFIED'}
                  </div>
                </div>

                {/* Specification Sheet Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    {/* Location & Trade */}
                    <div className="flex items-center justify-between text-xs font-mono text-[#A8967D] mb-1.5">
                      <span className="font-bold text-[#BC5434] uppercase">{product.category}</span>
                      <span className="flex items-center gap-1 text-[#8C7A65] truncate max-w-[140px]">
                        <MapPin className="w-3 h-3 text-[#8C682A]" /> {product.location}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif font-bold text-[#F5EEDB] text-base line-clamp-2 group-hover:text-[#DDB158] transition leading-snug">
                      {product.title}
                    </h3>

                    {/* Master Artisan */}
                    <div className="mt-2 text-xs font-serif text-[#C4B394] flex items-center gap-1.5">
                      <span>Crafted by</span>
                      <span className="text-[#F5EEDB] font-bold underline decoration-[#C99A45]/40">{product.artisanName}</span>
                    </div>
                  </div>

                  {/* Price & Action Plate */}
                  <div className="pt-3 border-t border-[#332517] flex items-center justify-between">
                    <div>
                      <div className="text-[10px] font-mono uppercase text-[#8C7A65]">Direct Workshop Price</div>
                      <div className="flex items-baseline gap-2">
                        <span className="text-lg font-black font-mono text-[#F5EEDB] flex items-center">
                          <IndianRupee className="w-4 h-4 text-[#C99A45]" />{product.price.toLocaleString()}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs font-mono text-[#6E5D4B] line-through">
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
                          className="px-2.5 py-1.5 rounded bg-[#2A1F13] hover:bg-[#382A1B] text-[#DDB158] border border-[#5C452C] text-xs font-serif font-bold transition"
                        >
                          Commission
                        </button>
                      )}
                      <div className="w-8 h-8 rounded bg-[#221B13] group-hover:bg-[#C99A45] group-hover:text-[#120D08] text-[#C4B394] flex items-center justify-center transition border border-[#382C1E]">
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Featured Guilds Spotlight */}
        <div className="mt-20">
          <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-[#382C1E]">
            <div>
              <div className="text-xs font-mono uppercase tracking-widest text-[#C99A45] mb-1 font-bold">
                Venerated Guildmasters
              </div>
              <h3 className="text-2xl font-serif font-bold text-[#F5EEDB]">
                Imperial Artisan Lineages
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {artisans.slice(0, 3).map((artisan) => (
              <div
                key={artisan.id}
                onClick={() => onSelectArtisan(artisan)}
                className="rugged-card p-5 rounded-lg border-2 border-[#382C1E] hover:border-[#C99A45] transition cursor-pointer group"
              >
                <div className="flex items-center gap-3.5 mb-3">
                  <img
                    src={artisan.avatar}
                    alt={artisan.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-[#C99A45] sepia-[0.2]"
                  />
                  <div>
                    <h4 className="font-serif font-bold text-[#F5EEDB] text-base group-hover:text-[#DDB158] transition">
                      {artisan.name}
                    </h4>
                    <p className="text-xs font-mono text-[#BC5434]">{artisan.guildTitle || artisan.craft}</p>
                    <div className="flex items-center gap-1 text-[11px] text-[#8C7A65] font-sans mt-0.5">
                      <MapPin className="w-3 h-3 text-[#8C682A]" /> {artisan.location}
                    </div>
                  </div>
                </div>

                <p className="text-xs font-serif text-[#C4B394] line-clamp-2 mb-3 bg-[#140F0A] p-2.5 rounded border border-[#2D2115] italic">
                  "{artisan.bio}"
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-[#332517] text-xs">
                  <div className="flex items-center gap-1 text-[#DDB158]">
                    <Star className="w-3.5 h-3.5 fill-[#C99A45] text-[#C99A45]" />
                    <span className="font-bold font-mono">{artisan.rating}</span>
                    <span className="text-[#8C7A65] font-mono">({artisan.reviewsCount})</span>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#2A1F13] text-[#DDB158] border border-[#5C452C]">
                    {artisan.experience} Heritage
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