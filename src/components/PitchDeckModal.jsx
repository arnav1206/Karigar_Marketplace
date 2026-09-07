import React, { useState } from 'react';
import { 
  X, 
  ChevronLeft, 
  ChevronRight, 
  Layers, 
  Target, 
  Lightbulb, 
  Cpu, 
  Users, 
  BarChart, 
  TrendingUp,
  Award,
  ExternalLink
} from 'lucide-react';
import { HACKATHON_INFO } from '../data/mockData';

export default function PitchDeckModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "KARIGAR",
      subtitle: "AI-Powered Marketplace for Skilled Professionals",
      meta: "Hack Summit 7.0 • Aaruush '26 (SRM) • Team Obsidians",
      render: () => (
        <div className="text-center py-8 space-y-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-amber-500 via-orange-600 to-amber-700 mx-auto flex items-center justify-center shadow-xl shadow-amber-500/30">
            <span className="font-serif text-5xl font-black text-slate-950">क</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-serif font-black text-white">
            KARIGAR
          </h1>
          <p className="text-lg text-amber-300 font-medium">
            AI-powered marketplace for skilled professionals & Indian master artisans
          </p>
          <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 max-w-md mx-auto text-xs space-y-1 text-slate-300">
            <div><strong className="text-amber-400">Team Name:</strong> Team Obsidians</div>
            <div><strong className="text-amber-400">Team Lead:</strong> Arpita Ghatge</div>
            <div><strong className="text-amber-400">Track:</strong> Open Innovation</div>
          </div>
        </div>
      )
    },
    {
      title: "Problem Statement",
      subtitle: "The Broken Bridge in India's Artisan Economy",
      render: () => (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 py-4">
          <div className="p-5 bg-red-950/20 border border-red-500/30 rounded-2xl space-y-3">
            <h4 className="font-bold text-red-400 text-sm uppercase tracking-wider">For Skilled Professionals</h4>
            <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
              <li>Customer acquisition is heavily dependent on local networks & word-of-mouth.</li>
              <li>Creating professional digital listings is time-consuming & technically demanding.</li>
              <li>Catalogues, enquiries, orders and analytics are fragmented across disconnected tools.</li>
              <li>Limited digital visibility makes it hard to scale beyond immediate locality.</li>
            </ul>
          </div>

          <div className="p-5 bg-amber-950/20 border border-amber-500/30 rounded-2xl space-y-3">
            <h4 className="font-bold text-amber-400 text-sm uppercase tracking-wider">For Customers</h4>
            <ul className="text-xs text-slate-300 space-y-2 list-disc list-inside">
              <li>Skilled professionals and authentic local products are difficult to discover in one place.</li>
              <li>Prices, capabilities and available services are not consistently structured for comparison.</li>
              <li>Customization, hiring and communication often move across disconnected channels.</li>
              <li>Trust and discovery are especially difficult when searching beyond personal networks.</li>
            </ul>
          </div>

          <div className="md:col-span-2 text-center p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-amber-300 font-semibold">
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
          <p className="text-sm text-slate-300 text-center max-w-xl mx-auto">
            Karigar is an AI-powered marketplace built to bridge the gap between skilled professionals and customers looking for authentic products, personalised services, and unique experiences.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 bg-slate-950 rounded-2xl border border-amber-500/30 space-y-2">
              <div className="font-bold text-amber-400 text-sm">AI-Powered Onboarding</div>
              <div className="text-xs text-slate-300 space-y-1">
                <div>📸 Photo + 1-sentence description</div>
                <div>⚡ AI understands the product with vision & NLP</div>
                <div>🏷️ Generates category, attributes & professional copy</div>
                <div>⏱️ Publishes a ready-to-use catalogue in &lt;60 seconds</div>
              </div>
            </div>

            <div className="p-5 bg-slate-950 rounded-2xl border border-emerald-500/30 space-y-2">
              <div className="font-bold text-emerald-400 text-sm">Provider Business Dashboard</div>
              <div className="text-xs text-slate-300 space-y-1">
                <div>📦 Enquiries • Orders • Customer interactions</div>
                <div>🚚 Shipments & Escrow Payment tracking</div>
                <div>📊 Demand insights & city-level analytics</div>
                <div>💼 One operating layer for the artisan business</div>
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
        <div className="space-y-4 py-2">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
              <div className="font-bold text-amber-400">1. AI Catalog Engine</div>
              <div className="text-[11px] text-slate-400 mt-1">Vision + NLP extraction, auto category & description</div>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
              <div className="font-bold text-amber-400">2. Discovery Engine</div>
              <div className="text-[11px] text-slate-400 mt-1">Semantic search, location matching & recommendations</div>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
              <div className="font-bold text-amber-400">3. Interaction Layer</div>
              <div className="text-[11px] text-slate-400 mt-1">Enquiry AI, custom requests & booking workflows</div>
            </div>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
              <div className="font-bold text-amber-400">4. Intelligence Layer</div>
              <div className="text-[11px] text-slate-400 mt-1">Orders, business analytics & macro demand insights</div>
            </div>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs">
            <div className="font-bold text-slate-200 mb-2">Production Tech Stack</div>
            <div className="grid grid-cols-2 gap-2 text-slate-400">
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
            <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">7.47 Cr+</div>
              <div className="text-xs font-semibold text-slate-200 mt-1">MSME Enterprises</div>
              <div className="text-[10px] text-slate-500">Economic Survey 2025-26</div>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">31.1%</div>
              <div className="text-xs font-semibold text-slate-200 mt-1">Share of India's GDP</div>
              <div className="text-[10px] text-slate-500">Economic Survey 2025-26</div>
            </div>
            <div className="p-4 bg-slate-950 rounded-2xl border border-amber-500/30">
              <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">30 Lakh+</div>
              <div className="text-xs font-semibold text-slate-200 mt-1">PM Vishwakarma Artisans</div>
              <div className="text-[10px] text-slate-500">PIB Govt of India, March 2026</div>
            </div>
          </div>

          <div className="p-4 bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-300 leading-relaxed">
            <strong className="text-amber-400">Why this matters:</strong> MSMEs account for 35.4% of manufacturing output and 48.58% of exports. PM Vishwakarma supports 18 traditional trades with over 30 lakh verified artisans registered by March 2026 — a direct high-intent supply base for Karigar.
          </div>
        </div>
      )
    },
    {
      title: "Team Obsidians",
      subtitle: "Where Skill Meets Opportunity",
      render: () => (
        <div className="py-4 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {HACKATHON_INFO.teamMembers.map((member, i) => (
              <div key={i} className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
                <img 
                  src={member.avatar} 
                  alt={member.name} 
                  className="w-12 h-12 rounded-full object-cover mx-auto mb-2 border border-amber-500/40" 
                />
                <div className="font-bold text-white text-xs">{member.name}</div>
                <div className="text-[11px] text-amber-400 font-semibold">{member.role}</div>
                <div className="text-[10px] text-slate-400 mt-1">{member.focus}</div>
              </div>
            ))}
          </div>

          <div className="text-center font-serif text-lg font-bold text-amber-300 tracking-wider">
            KARIGAR — WHERE SKILL MEETS OPPORTUNITY.
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-8 flex flex-col">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 text-xs font-bold font-mono">
              Slide {currentSlide + 1} of {slides.length}
            </span>
            <span className="text-xs text-slate-400">Hack Summit 7.0 Pitch Deck</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Slide Content */}
        <div className="p-6 sm:p-8 flex-1">
          <div className="mb-4">
            <h3 className="font-serif font-black text-2xl text-white">
              {slides[currentSlide].title}
            </h3>
            <p className="text-xs text-amber-400 font-medium">
              {slides[currentSlide].subtitle}
            </p>
          </div>

          {slides[currentSlide].render()}
        </div>

        {/* Slide Navigation Footer */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <button
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700 disabled:opacity-40 transition"
          >
            <ChevronLeft className="w-4 h-4" /> Previous
          </button>

          <div className="flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentSlide(i)}
                className={`w-2.5 h-2.5 rounded-full transition ${
                  currentSlide === i ? 'bg-amber-400 w-6' : 'bg-slate-700 hover:bg-slate-600'
                }`}
              />
            ))}
          </div>

          <button
            onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
            disabled={currentSlide === slides.length - 1}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 text-xs font-bold hover:bg-amber-400 disabled:opacity-40 transition"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}