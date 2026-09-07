import React, { useState } from 'react';
import { 
  X, 
  Wand2, 
  Sparkles, 
  IndianRupee, 
  Calendar, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  FileText
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CustomCommissionModal({ 
  product, 
  isOpen, 
  onClose,
  onOrderCreated
}) {
  if (!isOpen) return null;

  const [customDescription, setCustomDescription] = useState("");
  const [dimensions, setDimensions] = useState("Custom (e.g. 24 inch x 18 inch)");
  const [budgetRange, setBudgetRange] = useState("₹5,000 - ₹8,000");
  const [deadline, setDeadline] = useState("Within 14 days");
  const [isEstimating, setIsEstimating] = useState(false);
  const [aiEstimate, setAiEstimate] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleRunAiEstimate = () => {
    setIsEstimating(true);
    setTimeout(() => {
      setIsEstimating(false);
      setAiEstimate({
        estimatedCost: product ? Math.round(product.price * 1.35) : 6500,
        craftingHours: 28,
        materialRequirements: "High-grade alloy / seasoning required",
        recommendedTimeline: "10-12 days",
        feasibilityScore: "98% (High Feasibility)"
      });
    }, 1000);
  };

  const handleSubmitCustomOrder = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });

    if (onOrderCreated) {
      const newOrder = {
        id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
        customerName: "You (Verified Buyer)",
        city: "Mumbai, Maharashtra",
        productTitle: "Custom: " + (product ? product.title : "Artisanal Commission"),
        price: aiEstimate ? aiEstimate.estimatedCost : (product ? product.price : 5000),
        status: "In Crafting",
        date: "Just now",
        deadline: deadline,
        paymentStatus: "Secured in Escrow",
        customSpecs: customDescription || "Bespoke dimensions and custom engraving."
      };
      onOrderCreated(newOrder);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <MessageSquare className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">Direct Custom Commission</h3>
              <p className="text-xs text-slate-400">Collaborate with artisan {product ? product.artisanName : "Master"}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/30">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-serif font-bold text-white">Custom Commission Sent!</h4>
            <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
              Your inquiry and AI-generated estimate have been routed to the artisan's **Karigar Studio Dashboard**. You can track progress and chat with the artisan in real time.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition"
            >
              Back to Marketplace
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitCustomOrder} className="p-6 space-y-4">
            {/* Target Product Reference */}
            {product && (
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center gap-3">
                <img 
                  src={product.images[0]} 
                  alt={product.title} 
                  className="w-12 h-12 rounded-lg object-cover"
                />
                <div>
                  <div className="text-xs font-bold text-white line-clamp-1">{product.title}</div>
                  <div className="text-[11px] text-amber-400">Base craft price: ₹{product.price.toLocaleString()}</div>
                </div>
              </div>
            )}

            {/* Customization Details */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 block mb-1.5">
                Describe Your Customization & Specific Requirements
              </label>
              <textarea
                value={customDescription}
                onChange={(e) => setCustomDescription(e.target.value)}
                required
                rows={3}
                placeholder="E.g., I want an extra 20cm height, specific family crest engraving, or dual-tone antique copper finish..."
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Target Budget</label>
                <input
                  type="text"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200"
                />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-400 block mb-1">Preferred Deadline</label>
                <input
                  type="text"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-700 rounded-xl text-xs text-slate-200"
                />
              </div>
            </div>

            {/* AI Estimate Box */}
            <div className="p-4 bg-slate-950 rounded-xl border border-amber-500/30">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> AI Custom Quotation Engine
                </span>
                <button
                  type="button"
                  onClick={handleRunAiEstimate}
                  disabled={isEstimating}
                  className="text-[11px] text-amber-300 hover:underline flex items-center gap-1"
                >
                  <Wand2 className="w-3 h-3" />
                  {isEstimating ? "Calculating..." : "Auto-Calculate Feasibility"}
                </button>
              </div>

              {aiEstimate ? (
                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-slate-800">
                  <div>
                    <span className="text-slate-400">Estimated Fair Price:</span>
                    <div className="font-bold text-white text-sm flex items-center">
                      <IndianRupee className="w-3.5 h-3.5 text-amber-400" />{aiEstimate.estimatedCost.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <span className="text-slate-400">Crafting Hours:</span>
                    <div className="font-bold text-slate-200">{aiEstimate.craftingHours} Hours ({aiEstimate.recommendedTimeline})</div>
                  </div>
                </div>
              ) : (
                <p className="text-[11px] text-slate-400">
                  Click 'Auto-Calculate Feasibility' to let Karigar AI predict fair pricing, material needs, and labor hours before sending.
                </p>
              )}
            </div>

            {/* Submit */}
            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 py-2.5 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700 transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="w-2/3 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 transition"
              >
                <Send className="w-4 h-4" />
                <span>Send Custom Request & Escrow Lock</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}