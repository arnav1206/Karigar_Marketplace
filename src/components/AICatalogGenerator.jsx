import React, { useState } from 'react';
import { 
  Sparkles, 
  CheckCircle2, 
  RefreshCw, 
  X, 
  Flame, 
  Hammer, 
  Scroll, 
  IndianRupee, 
  ShieldCheck, 
  Layers 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PRESET_CRAFT_SAMPLES } from '../data/mockData';

export default function AICatalogGenerator({ isOpen, onClose, onProductCreated }) {
  const [selectedPreset, setSelectedPreset] = useState(PRESET_CRAFT_SAMPLES[0]);
  const [userSentence, setUserSentence] = useState(PRESET_CRAFT_SAMPLES[0].defaultSentence);
  const [isProcessing, setIsProcessing] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const [generatedResult, setGeneratedResult] = useState(null);

  if (!isOpen) return null;

  const pipelineSteps = [
    "AI Vision Engine inspecting mineral textures, metallurgical cast & timber geometry...",
    "Extracting Vedic / PM Vishwakarma craft classification & geographic provenance...",
    "Inking professional archival description & cultural storytelling...",
    "Calibrating fair artisan guild remuneration & minting digital certificate!"
  ];

  const handleSelectPreset = (preset) => {
    setSelectedPreset(preset);
    setUserSentence(preset.defaultSentence);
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
          particleCount: 90,
          spread: 75,
          colors: ['#C99A45', '#BC5434', '#EFE6D3', '#8C682A'],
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
        badge: "Just Forged via AI",
        guildStamp: "BASTAR CERTIFIED • " + new Date().getFullYear(),
        images: [selectedPreset.rawImage],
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-4xl bg-[#15110C] border-2 border-[#5C452C] rounded-xl shadow-2xl overflow-hidden my-8 woodcut-border">
        
        {/* Header - Stamped Brass Plate */}
        <div className="px-6 py-4 border-b-2 border-[#3D2E1E] bg-[#1C150E] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded bg-[#8C682A]/30 text-[#DDB158] flex items-center justify-center border border-[#C99A45]">
              <Hammer className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-black text-lg text-[#F5EEDB]">The AI Catalog Forge</h3>
              <p className="text-xs text-[#A8967D] font-mono">Photograph + One Sentence Description &rarr; Certified Digital Storefront in &lt;60s</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded text-[#A8967D] hover:text-white hover:bg-[#281D14] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Forge Chamber Body */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Left Column: Specimen Presets & Prompt */}
          <div className="md:col-span-6 space-y-4">
            <div>
              <label className="text-xs font-serif font-bold uppercase tracking-widest text-[#DDB158] block mb-2">
                1. Select Ancient Craft Specimen
              </label>
              
              <div className="grid grid-cols-2 gap-2 mb-3">
                {PRESET_CRAFT_SAMPLES.map((preset) => (
                  <button
                    key={preset.id}
                    onClick={() => handleSelectPreset(preset)}
                    className={`p-2 rounded border text-left flex items-center gap-2.5 transition ${
                      selectedPreset.id === preset.id
                        ? 'bg-[#2A1F13] border-[#C99A45] text-[#F5EEDB]'
                        : 'bg-[#19130D] border-[#382B1B] text-[#A8967D] hover:bg-[#221910]'
                    }`}
                  >
                    <img 
                      src={preset.rawImage} 
                      alt={preset.name} 
                      className="w-10 h-10 rounded object-cover border border-[#4A3926]" 
                    />
                    <div className="overflow-hidden">
                      <div className="text-xs font-serif font-bold truncate">{preset.name}</div>
                      <div className="text-[10px] font-mono text-[#8C7A65] truncate">{preset.category}</div>
                    </div>
                  </button>
                ))}
              </div>

              {/* Specimen Inspection Plate */}
              <div className="relative rounded-lg overflow-hidden border-2 border-[#3D2E1E] bg-[#0E0A07] h-44 flex items-center justify-center">
                <img 
                  src={selectedPreset.rawImage} 
                  alt="Craft preview" 
                  className="w-full h-full object-cover sepia-[0.15]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F0C09] via-transparent to-transparent flex items-end p-3">
                  <div className="text-xs font-mono text-[#C4B394]">
                    <span className="font-bold text-[#DDB158]">Surface Scan:</span> Mineral & Fiber Grain Detected
                  </div>
                </div>
              </div>
            </div>

            {/* Artisan Description Prompt */}
            <div>
              <label className="text-xs font-serif font-bold uppercase tracking-widest text-[#DDB158] block mb-1.5">
                2. Artisan's Spoken / Typed Dictation
              </label>
              <textarea
                value={userSentence}
                onChange={(e) => setUserSentence(e.target.value)}
                rows={2}
                placeholder="Dictate your creation in any regional language..."
                className="w-full px-3.5 py-2.5 bg-[#0F0C09] border-2 border-[#3D2E1E] rounded-lg text-xs text-[#E8DFD3] placeholder-[#786650] focus:outline-none focus:border-[#C99A45] transition font-sans"
              />
              <p className="text-[11px] font-mono text-[#8C7A65] mt-1">Artisans can dictate in Hindi, Gondi, Tamil or local dialects. Natural Language AI handles transcription.</p>
            </div>

            {/* Ignition Forge Button */}
            <button
              onClick={handleRunAI}
              disabled={isProcessing}
              className="w-full py-3 px-4 rounded-lg bg-gradient-to-r from-[#C99A45] via-[#DDB158] to-[#9E732B] hover:brightness-110 text-[#120D08] font-serif font-black text-sm shadow-xl flex items-center justify-center gap-2 transition transform active:scale-98 disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin text-[#120D08]" />
                  <span>The Guild Forge is Operating...</span>
                </>
              ) : (
                <>
                  <Flame className="w-4 h-4 fill-[#120D08]" />
                  <span>Synthesize Archival Catalog (&lt;60s)</span>
                </>
              )}
            </button>
          </div>

          {/* Right Column: Inked Output & Certification */}
          <div className="md:col-span-6 flex flex-col">
            <label className="text-xs font-serif font-bold uppercase tracking-widest text-[#DDB158] block mb-2">
              3. The Minted Archival Certificate
            </label>

            {/* Processing Anvil Animation */}
            {isProcessing && (
              <div className="flex-1 bg-[#1A140E] border-2 border-[#C99A45]/40 rounded-lg p-6 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full border-4 border-[#3D2E1E] border-t-[#C99A45] animate-spin" />
                  <Hammer className="w-6 h-6 text-[#DDB158] absolute inset-0 m-auto animate-pulse" />
                </div>
                <div>
                  <div className="text-sm font-serif font-bold text-[#F5EEDB]">Stage {stepIndex + 1} of {pipelineSteps.length}</div>
                  <p className="text-xs font-mono text-[#C4B394] mt-1.5 max-w-xs">{pipelineSteps[stepIndex]}</p>
                </div>
              </div>
            )}

            {/* Awaiting Ignition */}
            {!isProcessing && !generatedResult && (
              <div className="flex-1 bg-[#120E09] border-2 border-dashed border-[#3D2E1E] rounded-lg p-6 flex flex-col items-center justify-center text-center text-[#786650] space-y-2">
                <Layers className="w-10 h-10 text-[#4A3926]" />
                <div className="text-sm font-serif font-bold text-[#A8967D]">The Anvil is Quiet</div>
                <p className="text-xs max-w-xs font-sans">Trigger the AI Forge on the left to extract cultural provenance and generate a certified catalog entry.</p>
              </div>
            )}

            {/* Inked Parchment Certificate Output */}
            {!isProcessing && generatedResult && (
              <div className="flex-1 parchment-sheet rounded-lg p-5 flex flex-col justify-between space-y-3 relative overflow-hidden">
                {/* Embedded Wax Seal Stamp */}
                <div className="absolute -top-3 -right-3 w-16 h-16 rounded-full wax-seal flex items-center justify-center text-[9px] font-mono font-bold text-[#FFE6B0] uppercase rotate-12 shadow-lg">
                  VERIFIED
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-0.5 rounded bg-[#3E7366]/20 text-[#245448] border border-[#3E7366]/40 text-[10px] font-mono font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3 text-[#245448]" /> PMV Confirmed ({generatedResult.confidence})
                    </span>
                    <span className="text-[10px] font-mono text-[#5C452C]">Minted in 42s</span>
                  </div>

                  <h4 className="font-serif font-black text-[#1A140E] text-base leading-snug">
                    {generatedResult.title}
                  </h4>

                  <p className="text-xs text-[#3D3020] mt-2 font-serif bg-[#E4D5BE]/70 p-2.5 rounded border border-[#C4B394] leading-relaxed italic">
                    "{generatedResult.story}"
                  </p>

                  <div className="grid grid-cols-2 gap-2 mt-3 text-xs">
                    <div className="bg-[#E4D5BE]/90 p-2 rounded border border-[#C4B394]">
                      <div className="text-[10px] font-mono uppercase text-[#735A3D]">Guaranteed Artisan Price</div>
                      <div className="font-bold font-mono text-[#1A140E] flex items-center text-sm">
                        <IndianRupee className="w-3.5 h-3.5 text-[#BC5434]" />{generatedResult.suggestedPrice.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-[#E4D5BE]/90 p-2 rounded border border-[#C4B394]">
                      <div className="text-[10px] font-mono uppercase text-[#735A3D]">Crafting Lead Time</div>
                      <div className="font-bold font-serif text-[#1A140E]">{generatedResult.turnaroundDays} Solar Days</div>
                    </div>
                  </div>

                  {/* Archival Tags */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {generatedResult.tags.map((tag, i) => (
                      <span key={i} className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#D9C4A6] text-[#2D2114] border border-[#BFA582]">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Publish Stamp Action */}
                <div className="pt-2 border-t border-[#C4B394] flex gap-2">
                  <button
                    onClick={handlePublishToMarketplace}
                    className="flex-1 py-2.5 rounded bg-[#BC5434] hover:bg-[#A33D20] text-[#FFF5DC] font-serif font-black text-xs flex items-center justify-center gap-1.5 transition shadow"
                  >
                    <Scroll className="w-4 h-4" />
                    <span>Inscribe Into Live Bazaar Ledger</span>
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