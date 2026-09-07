import React from 'react';
import { 
  X, 
  MapPin, 
  Star, 
  ShieldCheck, 
  IndianRupee, 
  Scroll, 
  MessageSquare,
  CheckCircle2,
  Hammer
} from 'lucide-react';

export default function ArtisanDetailModal({ 
  product, 
  artisan, 
  isOpen, 
  onClose, 
  onRequestCustom 
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#15110C] border-2 border-[#5C452C] rounded-xl shadow-2xl overflow-hidden my-8 woodcut-border">
        
        {/* Close */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded bg-[#221B13] text-[#A8967D] hover:text-white border border-[#4A3926] transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Artifact Display */}
          <div className="md:col-span-6 bg-[#0E0B07] p-6 flex flex-col justify-between border-r-2 border-[#382C1E]">
            <div className="relative aspect-square rounded-lg overflow-hidden border-2 border-[#382C1E]">
              <img 
                src={product ? product.images[0] : artisan.cover} 
                alt="Product" 
                className="w-full h-full object-cover sepia-[0.1]"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#15100B]/90 text-[10px] font-mono font-bold text-[#DDB158] border border-[#C99A45]">
                100% AUTHENTIC MASTERWORK
              </div>
            </div>

            {/* Cultural Provenance Ledger Sheet */}
            <div className="mt-4 p-3.5 parchment-sheet rounded text-xs">
              <div className="text-[10px] uppercase font-mono font-bold text-[#7C2D16] tracking-wider mb-1 flex items-center gap-1">
                <Scroll className="w-3.5 h-3.5" /> Cultural Provenance & Oral History
              </div>
              <p className="font-serif leading-relaxed italic text-[#2D2114]">
                "{product ? product.provenance : artisan.bio}"
              </p>
            </div>
          </div>

          {/* Right: Mastercraft Record */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs font-mono text-[#A8967D] mb-2">
                <span className="font-bold text-[#BC5434] uppercase tracking-wider">
                  {product ? product.category : artisan.craft}
                </span>
                <div className="flex items-center gap-1 text-[#DDB158]">
                  <Star className="w-3.5 h-3.5 fill-[#C99A45] text-[#C99A45]" />
                  <span className="font-bold">{product ? product.rating : artisan.rating}</span>
                  <span className="text-[#8C7A65]">({product ? product.reviewsCount : artisan.reviewsCount} records)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-serif font-black text-[#F5EEDB] leading-snug">
                {product ? product.title : artisan.name}
              </h2>

              {/* Artisan Registry Block */}
              {product && (
                <div className="mt-4 p-3 bg-[#1C150E] rounded border-2 border-[#382C1E] flex items-center gap-3">
                  <div className="w-10 h-10 rounded bg-[#8C682A]/30 flex items-center justify-center font-serif font-bold text-[#DDB158] border border-[#C99A45]">
                    {product.artisanName.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-serif font-bold text-[#F5EEDB] flex items-center gap-1">
                      {product.artisanName}
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C99A45]" />
                    </div>
                    <div className="text-[11px] font-sans text-[#A8967D] flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-[#8C682A]" /> {product.location}
                    </div>
                  </div>
                </div>
              )}

              {/* Material & Dimension Ledger */}
              {product && (
                <div className="mt-4 space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-1.5 border-b border-[#2D2115]">
                    <span className="text-[#8C7A65]">Raw Matter</span>
                    <span className="text-[#E0CDB2] font-serif text-right max-w-[200px]">{product.materials}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#2D2115]">
                    <span className="text-[#8C7A65]">Dimensions</span>
                    <span className="text-[#E0CDB2]">{product.dimensions}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#2D2115]">
                    <span className="text-[#8C7A65]">Forging Time</span>
                    <span className="text-[#E0CDB2]">{product.leadTimeDays} Solar Days</span>
                  </div>
                </div>
              )}
            </div>

            {/* Price & Action */}
            {product && (
              <div className="pt-4 border-t-2 border-[#382C1E]">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#8C7A65]">Artisan Fair Price Guarantee</div>
                    <div className="text-2xl font-mono font-black text-[#F5EEDB] flex items-center">
                      <IndianRupee className="w-5 h-5 text-[#C99A45]" />{product.price.toLocaleString()}
                    </div>
                  </div>
                  <span className="text-xs font-mono text-[#3E7366] bg-[#3E7366]/15 border border-[#3E7366]/40 px-2.5 py-1 rounded">
                    Pan-India Protected Transit
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      onRequestCustom(product);
                      onClose();
                    }}
                    className="py-3 px-4 rounded bg-[#261E15] hover:bg-[#33281C] text-[#DDB158] font-serif font-bold text-xs border border-[#5C452C] flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Request Custom Work</span>
                  </button>

                  <button
                    onClick={() => {
                      alert("Bespoke purchase registered! Directing to PM Vishwakarma escrow ledger.");
                      onClose();
                    }}
                    className="py-3 px-4 rounded bg-gradient-to-r from-[#C99A45] via-[#DDB158] to-[#9E732B] hover:brightness-110 text-[#120D08] font-serif font-black text-xs shadow-lg flex items-center justify-center gap-1.5 transition"
                  >
                    <CheckCircle2 className="w-4 h-4 fill-[#120D08] text-[#DDB158]" />
                    <span>Direct Buy (Escrow Lock)</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}