import React, { useState } from 'react';
import { 
  X, 
  IndianRupee, 
  Send, 
  CheckCircle2, 
  MessageSquare,
  Hammer,
  Scroll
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
  const [budgetRange, setBudgetRange] = useState("₹5,000 - ₹8,000");
  const [deadline, setDeadline] = useState("Within 14 solar days");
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
        materialRequirements: "Authentic alloy & alluvial core preparation",
        recommendedTimeline: "10-12 days",
        feasibilityScore: "98% (High Feasibility)"
      });
    }, 900);
  };

  const handleSubmitCustomOrder = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 65,
      origin: { y: 0.6 }
    });

    if (onOrderCreated) {
      const newOrder = {
        id: "REG-" + Math.floor(1000 + Math.random() * 9000),
        customerName: "Patron (Verified Buyer)",
        city: "Mumbai, Maharashtra",
        productTitle: "Bespoke: " + (product ? product.title : "Custom Guild Commission"),
        price: aiEstimate ? aiEstimate.estimatedCost : (product ? product.price : 5000),
        status: "In Kiln & Foundry",
        date: "Just now",
        deadline: deadline,
        paymentStatus: "Locked in Escrow Vault",
        customSpecs: customDescription || "Bespoke dimensions and sacred family insignia."
      };
      onOrderCreated(newOrder);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#15110C] border-2 border-[#5C452C] rounded-xl shadow-2xl overflow-hidden my-8 woodcut-border">
        
        {/* Header */}
        <div className="px-6 py-4 border-b-2 border-[#3D2E1E] bg-[#1C150E] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded bg-[#8C682A]/30 text-[#DDB158] flex items-center justify-center border border-[#C99A45]">
              <Hammer className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-black text-lg text-[#F5EEDB]">Direct Artisan Commission</h3>
              <p className="text-xs font-mono text-[#A8967D]">Requisition with {product ? product.artisanName : "Master Artisan"}</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded text-[#A8967D] hover:text-white hover:bg-[#281D14] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full wax-seal flex items-center justify-center mx-auto text-[#FFE6B0]">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-serif font-black text-[#F5EEDB]">Commission Inscribed in Ledger!</h4>
            <p className="text-xs font-serif text-[#C4B394] max-w-md mx-auto leading-relaxed">
              Your bespoke commission specifications have been forwarded to the master craftsman's workshop dashboard. Escrow vault has been initialized.
            </p>
            <button
              onClick={onClose}
              className="mt-4 px-6 py-2.5 rounded bg-[#C99A45] hover:bg-[#DDB158] text-[#120D08] font-serif font-bold text-xs transition shadow"
            >
              Return to Guild Bazaar
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitCustomOrder} className="p-6 space-y-4">
            {product && (
              <div className="p-3 bg-[#1B140D] rounded border border-[#382C1E] flex items-center gap-3">
                <img 
                  src={product.images[0]} 
                  alt={product.title} 
                  className="w-12 h-12 rounded object-cover border border-[#4A3926] sepia-[0.1]"
                />
                <div>
                  <div className="text-xs font-serif font-bold text-[#F5EEDB] line-clamp-1">{product.title}</div>
                  <div className="text-[11px] font-mono text-[#DDB158]">Base tribute: ₹{product.price.toLocaleString()}</div>
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-serif font-bold uppercase tracking-widest text-[#DDB158] block mb-1.5">
                Bespoke Specifications & Family Markings
              </label>
              <textarea
                value={customDescription}
                onChange={(e) => setCustomDescription(e.target.value)}
                required
                rows={3}
                placeholder="E.g. Inscribe family insignia 'V&K' at base, apply antique copper patina, require 30cm height..."
                className="w-full px-3.5 py-2.5 bg-[#0F0C09] border-2 border-[#382C1E] rounded-lg text-xs sm:text-sm text-[#E8DFD3] placeholder-[#786650] focus:outline-none focus:border-[#C99A45]"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-mono uppercase text-[#A8967D] block mb-1">Target Tribute</label>
                <input
                  type="text"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0F0C09] border border-[#382C1E] rounded text-xs font-mono text-[#E8DFD3]"
                />
              </div>
              <div>
                <label className="text-xs font-mono uppercase text-[#A8967D] block mb-1">Due Solar Date</label>
                <input
                  type="text"
                  value={deadline}
                  onChange={(e) => setDeadline(e.target.value)}
                  className="w-full px-3 py-2 bg-[#0F0C09] border border-[#382C1E] rounded text-xs font-mono text-[#E8DFD3]"
                />
              </div>
            </div>

            {/* AI Feasibility Assessment */}
            <div className="p-4 parchment-sheet rounded text-xs">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono font-bold text-[#7C2D16] flex items-center gap-1.5">
                  <Scroll className="w-3.5 h-3.5" /> AI Guild Estimator
                </span>
                <button
                  type="button"
                  onClick={handleRunAiEstimate}
                  disabled={isEstimating}
                  className="text-[11px] font-serif font-bold text-[#1A140E] hover:underline flex items-center gap-1"
                >
                  <Hammer className="w-3 h-3 text-[#BC5434]" />
                  {isEstimating ? "Calculating..." : "Compute Feasibility & Fair Tribute"}
                </button>
              </div>

              {aiEstimate ? (
                <div className="grid grid-cols-2 gap-2 text-xs pt-2 border-t border-[#C4B394] font-mono text-[#1A140E]">
                  <div>
                    <span className="text-[#735A3D]">Estimated Fair Tribute:</span>
                    <div className="font-black text-sm flex items-center text-[#1A140E]">
                      <IndianRupee className="w-3.5 h-3.5 text-[#BC5434]" />{aiEstimate.estimatedCost.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <span className="text-[#735A3D]">Handcrafted Labor:</span>
                    <div className="font-bold">{aiEstimate.craftingHours} Hours ({aiEstimate.recommendedTimeline})</div>
                  </div>
                </div>
              ) : (
                <p className="text-[11px] font-serif italic text-[#4A3B2B]">
                  Click 'Compute Feasibility' to let Karigar AI estimate raw materials, forging time, and fair remuneration.
                </p>
              )}
            </div>

            <div className="pt-2 flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="w-1/3 py-2.5 rounded bg-[#221B13] text-[#A8967D] font-serif font-bold text-xs hover:bg-[#2C2218] transition"
              >
                Retract
              </button>
              <button
                type="submit"
                className="w-2/3 py-2.5 rounded bg-gradient-to-r from-[#C99A45] via-[#DDB158] to-[#9E732B] hover:brightness-110 text-[#120D08] font-serif font-black text-xs flex items-center justify-center gap-2 shadow-lg transition"
              >
                <Send className="w-4 h-4" />
                <span>Inscribe Order & Lock Escrow</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}