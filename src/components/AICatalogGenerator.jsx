import React, { useState } from 'react';
import { 
  Sparkles, 
  Upload, 
  CheckCircle2, 
  Zap, 
  Tag, 
  IndianRupee, 
  Clock, 
  Share2, 
  RefreshCw, 
  ArrowRight,
  Layers,
  Wand2,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PRESET_CRAFT_SAMPLES } from '../data/mockData';

export default function AICatalogGenerator({ isOpen, onClose, onProductCreated }) {
  const [selectedPreset, setSelectedPreset] = useState(PRESET_CRAFT_SAMPLES[0]);
  const [userSentence, setUserSentence] = useState(PRESET_CRAFT_SAMPLES[0].defaultSentence);
  const [customImageUrl, setCustomImageUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [generatedResult, setGeneratedResult] = useState(null);

  if (!isOpen) return null;

  const pipelineSteps = [
    "AI Vision scanning textures, materials & craft geometry...",
    "Extracting cultural provenance & PM Vishwakarma trade category...",
    "Crafting SEO-ready professional storytelling description...",
    "Calculating fair artisan pricing & instant digital catalog ready!"
  ];

  const handleSelectPreset = (preset) => {
    setSelectedPreset(preset);
    setUserSentence(preset.defaultSentence);
    setCustomImageUrl(null);
    setGeneratedResult(null);
  };

  const handleRunAI = () => {
    setIsProcessing(true);
    setGeneratedResult(null);
    setStepIndex(0);

    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step < pipelineSteps.length) {
        setStepIndex(step);
      } else {
        clearInterval(interval);
        setIsProcessing(false);
        setGeneratedResult(selectedPreset.aiGenerated);
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }, 850);
  };

  const handlePublishToMarketplace = () => {
    if (generatedResult && onProductCreated) {
      const newProduct = {
        id: "prod-" + Date.now(),
        title: generatedResult.title,
        artisanId: "art-1",
        artisanName: "Master Rameshwar Bastia",
        location: "Bastar, Chhattisgarh",
        category: selectedPreset.category,
        price: generatedResult.suggestedPrice,
        originalPrice: Math.round(generatedResult.suggestedPrice * 1.25),
        rating: 5.0,
        reviewsCount: 1,
        leadTimeDays: generatedResult.turnaroundDays,
        isCustomizable: true,
        badge: "Just Published via AI",
        images: [customImageUrl || selectedPreset.rawImage],
        materials: generatedResult.materials,
        dimensions: generatedResult.dimensions,
        weight: generatedResult.weight,
        provenance: generatedResult.story,
        aiGeneratedMetadata: {
          generatedInSeconds: 38,
          confidenceScore: generatedResult.confidence,
          seoKeywords: generatedResult.tags
        }
      };
      onProductCreated(newProduct);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-8">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-white">AI Catalog Engine</h3>
              <p className="text-xs text-slate-400">Photo + 1-Sentence Description &rarr; Ready-to-Use Digital Storefront in &lt;60s</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Column: Input & Presets */}
          <div className="md:col-span-6 space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-2">
                1. Select Sample Craft or Upload Photo
              </label>
              
              <div className="grid grid-cols-2 gap-2 mb-3">
                {PRESET_CRAFT_SAMPLES.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset)}
                    className={`p-2 rounded-xl border text-left flex items-center gap-2.5 transition ${
                      selectedPreset.id === preset.id
                        ? 'bg-amber-500/20 border-amber-500/80 text-amber-200'
                        : 'bg-slate-800/50 border-slate-700/60 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <img 
                      src={preset.rawImage} 
                      alt={preset.name} 
                      className="w-10 h-10 rounded-lg object-cover" 
                    />
                    <div className="overflow-hidden">
                      <div className="text-xs font-semibold truncate">{preset.name}</div>
                      <div className="text-[10px] text-slate-400 truncate">{preset.category}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Craft Preview Box */}
              <div className="relative rounded-xl overflow-hidden border border-slate-700 bg-slate-950 h-44 flex items-center justify-center">
                <img 
                  src={customImageUrl || selectedPreset.rawImage} 
                  alt="Craft preview" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-3">
                  <div className="text-xs text-slate-300">
                    <span className="font-semibold text-amber-300">Detected Material:</span> High-resolution artisanal texture
                  </div>
                </div>
              </div>
            </div>

            {/* 1-Sentence Input */}
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-1.5">
                2. Artisan's One-Sentence Description
              </label>
              <textarea
                value={userSentence}
                onChange={(e) => setUserSentence(e.target.value)}
                rows={2}
                placeholder="Describe what you made (in English or Hindi)..."
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500 transition"
              />
              <p className="text-[11px] text-slate-500 mt-1">Artisans can speak or type in any local dialect. AI handles translation and SEO refinement.</p>
            </div>

            {/* Run Button */}
            <button
              onClick={handleRunAI}
              disabled={isProcessing}
              className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-400 text-slate-950 font-bold text-sm shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 transition transform active:scale-98 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                  <span>AI Catalog Engine Processing...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-4 h-4 fill-slate-950" />
                  <span>Generate AI Digital Listing (&lt;60s)</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Live Output & AI Synthesis */}
          <div className="md:col-span-6 flex flex-col">
            <label className="text-xs font-bold uppercase tracking-wider text-amber-400 block mb-2">
              3. AI-Synthesized Catalog Output
            </label>

            {/* Processing State */}
            {isProcessing && (
              <div className="flex-1 bg-slate-950/80 border border-amber-500/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-amber-400 absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <div className="text-sm font-bold text-amber-300">Processing Step {stepIndex + 1} of {pipelineSteps.length}</div>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">{pipelineSteps[stepIndex]}</p>
                </div>
              </div>
            )}

            {/* Empty State before generation */}
            {!isProcessing && !generatedResult && (
              <div className="flex-1 bg-slate-950/40 border border-dashed border-slate-700/80 rounded-2xl p-6 flex flex-col items-center justify-center text-center text-slate-500 space-y-2">
                <Layers className="w-10 h-10 text-slate-600 stroke-[1.5]" />
                <div className="text-sm font-semibold text-slate-400">No Catalog Generated Yet</div>
                <p className="text-xs max-w-xs">Click the button on the left to see the AI Vision + NLP extraction pipeline in action.</p>
              </div>
            )}

            {/* Generated Success State */}
            {!isProcessing && generatedResult && (
              <div className="flex-1 bg-slate-950/90 border border-amber-500/40 rounded-2xl p-4 sm:p-5 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> AI Verification Confirmed ({generatedResult.confidence})
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">Generated in 42s</span>
                  </div>

                  <h4 className="font-serif font-bold text-slate-100 text-sm leading-snug">
                    {generatedResult.title}
                  </h4>

                  <p className="text-xs text-slate-300 mt-2 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800 leading-relaxed">
                    {generatedResult.story}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                    <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                      <div className="text-[10px] text-slate-400">Fair Market Price</div>
                      <div className="font-bold text-amber-400 flex items-center">
                        <IndianRupee className="w-3.5 h-3.5" />{generatedResult.suggestedPrice.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                      <div className="text-[10px] text-slate-400">Lead Turnaround</div>
                      <div className="font-bold text-slate-200">{generatedResult.turnaroundDays} Days</div>
                    </div>
                  </div>

                  {/* Smart Tags */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {generatedResult.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-800 text-amber-300/80 border border-slate-700">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Publish CTA */}
                <div className="pt-2 border-t border-slate-800 flex gap-2">
                  <button
                    onClick={handlePublishToMarketplace}
                    className="flex-1 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <CheckCircle2 className="w-4 h-4 text-slate-950" />
                    <span>Publish to Live Marketplace</span>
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