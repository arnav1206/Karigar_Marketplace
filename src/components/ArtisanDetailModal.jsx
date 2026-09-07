import React from 'react';
import { 
  X, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Sparkles, 
  IndianRupee, 
  Clock, 
  Layers, 
  MessageSquare,
  CheckCircle2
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-950/80 text-slate-400 hover:text-white hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Gallery & Image */}
          <div className="md:col-span-6 bg-slate-950 p-6 flex flex-col justify-between">
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-slate-800">
              <img 
                src={product ? product.images[0] : artisan.cover} 
                alt="Product" 
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur text-[10px] font-bold text-amber-400 border border-amber-500/30">
                100% Authentic Handcrafted
              </div>
            </div>

            {/* Micro Provenance Tag */}
            <div className="mt-4 p-3 bg-slate-900/90 rounded-xl border border-slate-800 text-xs text-slate-300">
              <div className="text-[10px] uppercase font-bold text-amber-400 tracking-wider mb-1 flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Cultural Provenance & Heritage
              </div>
              <p className="leading-relaxed">
                {product ? product.provenance : artisan.bio}
              </p>
            </div>
          </div>

          {/* Right: Details, Artisan Story & Buy/Commission */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                <span className="font-bold text-amber-400 uppercase tracking-wider">
                  {product ? product.category : artisan.craft}
                </span>
                <div className="flex items-center gap-1 text-amber-300">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-bold">{product ? product.rating : artisan.rating}</span>
                  <span className="text-slate-500">({product ? product.reviewsCount : artisan.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="text-2xl font-serif font-bold text-white leading-snug">
                {product ? product.title : artisan.name}
              </h2>

              {/* Artisan Card */}
              {product && (
                <div className="mt-4 p-3 bg-slate-950/60 rounded-xl border border-slate-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center font-bold text-amber-400 font-serif border border-amber-500/30">
                    {product.artisanName.charAt(0)}
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-200 flex items-center gap-1">
                      {product.artisanName}
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
                    </div>
                    <div className="text-[11px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" /> {product.location}
                    </div>
                  </div>
                </div>
              )}

              {/* Specifications */}
              {product && (
                <div className="mt-4 space-y-2 text-xs">
                  <div className="flex justify-between py-1.5 border-b border-slate-800/80">
                    <span className="text-slate-400">Raw Materials</span>
                    <span className="text-slate-200 font-medium text-right max-w-[200px]">{product.materials}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/80">
                    <span className="text-slate-400">Dimensions</span>
                    <span className="text-slate-200 font-medium">{product.dimensions}</span>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-slate-800/80">
                    <span className="text-slate-400">Crafting Lead Time</span>
                    <span className="text-slate-200 font-medium">{product.leadTimeDays} Business Days</span>
                  </div>
                </div>
              )}
            </div>

            {/* Price & Action CTA */}
            {product && (
              <div className="pt-4 border-t border-slate-800">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <div className="text-[11px] text-slate-400">Guaranteed Fair Artisan Price</div>
                    <div className="text-2xl font-extrabold text-white flex items-center">
                      <IndianRupee className="w-5 h-5 text-amber-400" />{product.price.toLocaleString()}
                    </div>
                  </div>
                  <span className="text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 rounded-lg">
                    Free Pan-India Delivery
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      onRequestCustom(product);
                      onClose();
                    }}
                    className="py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 font-bold text-xs border border-amber-500/30 flex items-center justify-center gap-1.5 transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Request Custom Work</span>
                  </button>

                  <button
                    onClick={() => {
                      alert("Order placed successfully! In a live environment, this directs to Razorpay checkout and PM Vishwakarma escrow ledger.");
                      onClose();
                    }}
                    className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 flex items-center justify-center gap-1.5 transition"
                  >
                    <CheckCircle2 className="w-4 h-4 fill-slate-950 text-amber-400" />
                    <span>Direct Buy (Escrow)</span>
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