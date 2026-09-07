import React from 'react';
import { Award, ShieldCheck, Sparkles } from 'lucide-react';
import { HACKATHON_INFO } from '../data/mockData';

export default function TeamObsidiansSection({ onOpenDeck }) {
  return (
    <section className="py-16 border-t border-white/5 bg-slate-950/40">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-300 text-xs font-bold uppercase tracking-wider mb-2 border border-amber-500/20">
            <Award className="w-3.5 h-3.5" /> Hack Summit 7.0 • Aaruush '26
          </div>
          <h2 className="text-3xl font-serif font-bold text-white">
            Built by Team Obsidians
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Open Innovation Track • Empowering India's 30 Lakh+ PM Vishwakarma Artisans with AI
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {HACKATHON_INFO.teamMembers.map((member, idx) => (
            <div key={idx} className="glass-card p-5 rounded-2xl border border-slate-800 text-center hover:border-amber-500/40 transition">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-amber-500/40 shadow-lg"
              />
              <h4 className="font-serif font-bold text-white text-base">{member.name}</h4>
              <p className="text-xs text-amber-400 font-semibold mt-0.5">{member.role}</p>
              <p className="text-[11px] text-slate-400 mt-2 bg-slate-900/60 p-2 rounded-lg border border-slate-800/80">
                {member.focus}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={onOpenDeck}
            className="text-xs text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-4"
          >
            Click to view the complete interactive presentation deck &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}