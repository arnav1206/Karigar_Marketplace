import React from 'react';
import { Award, Scroll, ShieldCheck } from 'lucide-react';
import { HACKATHON_INFO } from '../data/mockData';

export default function TeamObsidiansSection({ onOpenDeck }) {
  return (
    <section className="py-16 border-t-2 border-[#382C1E] bg-[#130F0A]">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#BC5434]/20 text-[#E88A6E] text-xs font-mono uppercase tracking-widest mb-2 border border-[#BC5434]/40">
            <Award className="w-3.5 h-3.5 text-[#DDB158]" /> HACK SUMMIT 7.0 • AARUUSH '26
          </div>
          <h2 className="text-3xl font-serif font-black text-[#F5EEDB]">
            Built by Team Obsidians
          </h2>
          <p className="text-xs sm:text-sm font-serif text-[#C4B394] mt-2">
            Open Innovation Track • Empowering India's 30 Lakh+ PM Vishwakarma Artisans with Sovereign AI Commerce
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {HACKATHON_INFO.teamMembers.map((member, idx) => (
            <div key={idx} className="rugged-card p-5 rounded-lg border-2 border-[#382C1E] text-center hover:border-[#C99A45] transition">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-16 h-16 rounded-full object-cover mx-auto mb-3 border-2 border-[#C99A45] shadow-lg sepia-[0.2]"
              />
              <h4 className="font-serif font-bold text-[#F5EEDB] text-base">{member.name}</h4>
              <p className="text-xs font-mono text-[#DDB158] font-bold mt-0.5">{member.role}</p>
              <p className="text-[11px] font-sans text-[#A8967D] mt-2 bg-[#120D08] p-2 rounded border border-[#2B1E13]">
                {member.focus}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <button
            onClick={onOpenDeck}
            className="text-xs font-serif font-bold text-[#DDB158] hover:text-[#FFF5DC] underline underline-offset-4"
          >
            Click to inspect the complete interactive hackathon dossier &rarr;
          </button>
        </div>
      </div>
    </section>
  );
}