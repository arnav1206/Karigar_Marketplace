import React, { useState } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Scroll, 
  ShieldCheck, 
  Flame, 
  Hammer 
} from 'lucide-react';
import { HACKATHON_INFO } from '../data/mockData';

export default function PitchDeckModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "KARIGAR",
      subtitle: "The Master Artisan's Ledger & AI Marketplace",
      render: () => (
        <div className="text-center py-8 space-y-6">
          <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#8C682A] via-[#C99A45] to-[#543822] mx-auto flex items-center justify-center shadow-2xl border-2 border-[#E0B354]">
            <span className="font-display text-5xl font-black text-[#120D08]">क</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#F5EEDB]">
            KARIGAR
          </h1>
          <p className="text-lg font-serif text-[#DDB158] font-bold">
            Sovereign AI-powered marketplace for India's 30 Lakh+ skilled professionals
          </p>
          <div className="p-4 parchment-sheet rounded max-w-md mx-auto text-xs space-y-1 font-serif text-[#1A140E]">
            <div><strong className="font-mono text-[#7C2D16]">Team Name:</strong> Team Obsidians</div>
            <div><strong className="font-mono text-[#7C2D16]">Team Lead:</strong> Arpita Ghatge</div>
            <div><strong className="font-mono text-[#7C2D16]">Track:</strong> Open Innovation</div>
          </div>
        </div>
      )
    },
    {
      title: "Problem Statement",
      subtitle: "The Broken Bridge in India's Artisan Economy",
      render: () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4 font-serif">
          <div className="p-5 bg-[#241410] border-2 border-[#7C2D16] rounded space-y-3">
            <h4 className="font-bold text-[#E88A6E] text-sm uppercase tracking-wider font-mono">For Skilled Professionals</h4>
            <ul className="text-xs text-[#E0CDB2] space-y-2 list-disc list-inside leading-relaxed">
              <li>Customer acquisition is heavily dependent on local networks & word-of-mouth.</li>
              <li>Creating professional digital listings is time-consuming & technically demanding.</li>
              <li>Catalogues, enquiries, orders and analytics are fragmented across disconnected tools.</li>
              <li>Limited digital visibility makes it hard to scale beyond immediate locality.</li>
            </ul>
          </div>

          <div className="p-5 bg-[#251D12] border-2 border-[#8C682A] rounded space-y-3">
            <h4 className="font-bold text-[#DDB158] text-sm uppercase tracking-wider font-mono">For Customers</h4>
            <ul className="text-xs text-[#E0CDB2] space-y-2 list-disc list-inside leading-relaxed">
              <li>Skilled professionals and authentic local products are difficult to discover in one place.</li>
              <li>Prices, capabilities and available services are not consistently structured for comparison.</li>
              <li>Customization, hiring and communication often move across disconnected channels.</li>
              <li>Trust and discovery are especially difficult when searching beyond personal networks.</li>
            </ul>
          </div>

          <div className="md:col-span-2 text-center p-3 parchment-sheet rounded text-xs text-[#1A140E] font-serif font-bold italic">
            "India has abundant skilled talent, but lacks a frictionless digital bridge between that talent and modern customer demand."
          </div>
        </div>
      )
    },
    {
      title: "Proposed Solution",
      subtitle: "Digitizing Not Just Listings, But the Business Behind the Skill",
      render: () => (
        <div className="space-y-6 py-4">
          <p className="text-sm font-serif text-[#C4B394] text-center max-w-xl mx-auto">
            Karigar is an AI-powered marketplace built to bridge the gap between skilled professionals and customers looking for authentic products, personalised services, and unique experiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-[#1C150E] rounded border-2 border-[#C99A45] space-y-2">
              <div className="font-serif font-bold text-[#DDB158] text-sm">AI-Powered Onboarding Forge</div>
              <div className="text-xs font-mono text-[#C4B394] space-y-1">
                <div>📸 Photo + 1-sentence dictation</div>
                <div>⚡ AI extracts mineral/craft category via vision & NLP</div>
                <div>🏷️ Inks professional archival storytelling & tags</div>
                <div>⏱️ Publishes ready-to-use storefront in &lt;60 seconds</div>
              </div>
            </div>

            <div className="p-5 bg-[#141A14] rounded border-2 border-[#3E7366] space-y-2">
              <div className="font-serif font-bold text-[#5C9E8E] text-sm">Provider Business Ledger</div>
              <div className="text-xs font-mono text-[#C4B394] space-y-1">
                <div>📦 Enquiries • Orders • Custom requisitions</div>
                <div>🚚 Escrow payments & certified transit</div>
                <div>📊 City demand heatmaps & analytics</div>
                <div>💼 One operating ledger for the business behind skill</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Technical Architecture",
      subtitle: "Next.js, AI Intelligence Core, PostgreSQL & Cloud APIs",
      render: () => (
        <div className="space-y-4 py-2 font-mono">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-[#19130D] rounded border border-[#382C1E] text-center">
              <div className="font-bold text-[#DDB158]">1. AI Catalog Engine</div>
              <div className="text-[11px] text-[#8C7A65] mt-1 font-serif">Vision + NLP extraction, auto category & description</div>
            </div>
            <div className="p-3 bg-[#19130D] rounded border border-[#382C1E] text-center">
              <div className="font-bold text-[#DDB158]">2. Discovery Engine</div>
              <div className="text-[11px] text-[#8C7A65] mt-1 font-serif">Semantic search, location matching & recommendations</div>
            </div>
            <div className="p-3 bg-[#19130D] rounded border border-[#382C1E] text-center">
              <div className="font-bold text-[#DDB158]">3. Interaction Layer</div>
              <div className="text-[11px] text-[#8C7A65] mt-1 font-serif">Enquiry AI, custom requests & booking workflows</div>
            </div>
            <div className="p-3 bg-[#19130D] rounded border border-[#382C1E] text-center">
              <div className="font-bold text-[#DDB158]">4. Intelligence Layer</div>
              <div className="text-[11px] text-[#8C7A65] mt-1 font-serif">Orders, business analytics & macro demand insights</div>
            </div>
          </div>

          <div className="p-4 parchment-sheet rounded text-xs text-[#1A140E]">
            <div className="font-bold font-serif mb-2">Production Architecture Stack</div>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div>• <strong>Frontend:</strong> Next.js, React, TypeScript, Tailwind CSS</div>
              <div>• <strong>Backend:</strong> Next.js API Routes / Server Actions</div>
              <div>• <strong>Database:</strong> PostgreSQL with Prisma ORM</div>
              <div>• <strong>AI Core:</strong> Vision & Language Foundation Models</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Market Research & Macro Opportunity",
      subtitle: "7.47 Cr+ MSMEs & 30 Lakh+ PM Vishwakarma Artisans",
      render: () => (
        <div className="space-y-6 py-4">
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="brass-plaque p-4 rounded border-2 border-[#8C682A]">
              <div className="text-2xl sm:text-3xl font-black text-[#F5E1B5] font-mono">7.47 Cr+</div>
              <div className="text-xs font-serif font-bold text-[#D9C4A6] mt-1">MSME Enterprises</div>
              <div className="text-[10px] font-mono text-[#8C7A65]">Economic Survey 2025-26</div>
            </div>
            <div className="brass-plaque p-4 rounded border-2 border-[#8C682A]">
              <div className="text-2xl sm:text-3xl font-black text-[#F5E1B5] font-mono">31.1%</div>
              <div className="text-xs font-serif font-bold text-[#D9C4A6] mt-1">Share of India's GDP</div>
              <div className="text-[10px] font-mono text-[#8C7A65]">Economic Survey 2025-26</div>
            </div>
            <div className="brass-plaque p-4 rounded border-2 border-[#8C682A]">
              <div className="text-2xl sm:text-3xl font-black text-[#F5E1B5] font-mono">30 Lakh+</div>
              <div className="text-xs font-serif font-bold text-[#D9C4A6] mt-1">PM Vishwakarma Artisans</div>
              <div className="text-[10px] font-mono text-[#8C7A65]">PIB Govt of India, March 2026</div>
            </div>
          </div>

          <div className="p-4 parchment-sheet rounded text-xs text-[#1A140E] font-serif leading-relaxed">
            <strong className="font-mono text-[#7C2D16]">Why this matters:</strong> MSMEs account for 35.4% of manufacturing output and 48.58% of exports. PM Vishwakarma supports 18 traditional trades with over 30 lakh verified artisans registered by March 2026 — a direct high-intent supply base for Karigar.
          </div>
        </div>
      )
    },
    {
      title: "Team Obsidians",
      subtitle: "Where Ancient Skill Meets Modern Opportunity",
      render: () => (
        <div className="py-4 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {HACKATHON_INFO.teamMembers.map((member, i) => (
              <div key={i} className="p-3 bg-[#19130D] rounded border border-[#382C1E] text-center">
                <img 
                  src={member.avatar} 
                  alt={member.name} 
                  className="w-12 h-12 rounded-full object-cover mx-auto mb-2 border-2 border-[#C99A45] sepia-[0.2]" 
                />
                <div className="font-serif font-bold text-[#F5EEDB] text-xs">{member.name}</div>
                <div className="text-[11px] text-[#DDB158] font-mono">{member.role}</div>
                <div className="text-[10px] text-[#8C7A65] font-sans mt-1">{member.focus}</div>
              </div>
            ))}
          </div>

          <div className="text-center font-display text-lg font-black text-[#DDB158] tracking-widest">
            KARIGAR — WHERE SKILL MEETS OPPORTUNITY.
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#15110C] border-2 border-[#5C452C] rounded-xl shadow-2xl overflow-hidden my-8 flex flex-col woodcut-border">
        
        {/* Header */}
        <div className="px-6 py-4 border-b-2 border-[#3D2E1E] bg-[#1C150E] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-[#C99A45]/20 text-[#DDB158] text-xs font-mono font-bold">
              Record {currentSlide + 1} of {slides.length}
            </span>
            <span className="text-xs font-serif text-[#A8967D]">Hack Summit 7.0 Archival Folio</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded text-[#A8967D] hover:text-white hover:bg-[#281D14] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 flex-1">
          <div className="mb-4">
            <h3 className="font-serif font-black text-2xl text-[#F5EEDB]">
              {slides[currentSlide].title}
            </h3>
            <p className="text-xs font-mono text-[#DDB158]">
              {slides[currentSlide].subtitle}
            </p>
          </div>

          {slides[currentSlide].render()}
        </div>

        {/* Footer Navigation */}
        <div className="px-6 py-4 border-t-2 border-[#3D2E1E] bg-[#1C150E] flex items-center justify-between">
          <button
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className="flex items-center gap-1 px-3 py-1.5 rounded bg-[#241B12] text-[#E0CDB2] text-xs font-serif font-bold hover:bg-[#332517] disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition ${
                  currentSlide === i ? 'bg-[#C99A45] w-6' : 'bg-[#382C1E] hover:bg-[#4D3D2B]'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded bg-[#C99A45] text-[#120D08] text-xs font-serif font-black hover:bg-[#DDB158] disabled:opacity-40 transition"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}