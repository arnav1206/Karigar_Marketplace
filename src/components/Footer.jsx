import React from 'react';
import { ShieldCheck, Heart, Scroll } from 'lucide-react';
import { HACKATHON_INFO } from '../data/mockData';

export default function Footer({ onOpenDeck }) {
  return (
    <footer className="border-t-2 border-[#382C1E] bg-[#0C0906] py-12 text-[#A8967D] text-xs">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded bg-[#8C682A] flex items-center justify-center font-display font-black text-[#120D08] text-xl border border-[#DDB158]">
                क
              </div>
              <span className="font-serif text-xl font-bold text-[#F5EEDB] tracking-widest">KARIGAR</span>
            </div>
            <p className="text-[#A8967D] max-w-sm text-xs font-serif leading-relaxed">
              India's first AI-powered marketplace engineered to digitize the craft, cultural heritage, and sovereignty of over 30 Lakh+ PM Vishwakarma master artisans nationwide.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-[#DDB158]">
              <ShieldCheck className="w-4 h-4 text-[#BC5434]" />
              <span>Aligned with Government of India MSME & PM Vishwakarma Initiative</span>
            </div>
          </div>

          <div>
            <h5 className="font-serif font-bold text-[#F5EEDB] text-xs uppercase tracking-wider mb-3">Hack Summit 7.0</h5>
            <ul className="space-y-2 text-xs font-serif">
              <li><button onClick={onOpenDeck} className="hover:text-[#DDB158]">Archival Pitch Deck</button></li>
              <li><span className="text-[#6E5D4B]">Track: Open Innovation</span></li>
              <li><span className="text-[#6E5D4B]">Team: Team Obsidians</span></li>
              <li><span className="text-[#6E5D4B]">Aaruush '26 • SRM</span></li>
            </ul>
          </div>

          <div>
            <h5 className="font-serif font-bold text-[#F5EEDB] text-xs uppercase tracking-wider mb-3">Team Obsidians</h5>
            <ul className="space-y-1 text-[#C4B394] text-xs font-serif">
              <li>Arpita Ghatge (Lead)</li>
              <li>Iha Srivastava (Eng / Design)</li>
              <li>Akshaya Kumar (AI / ML)</li>
              <li>Arnav Goel (Business / Ops)</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#291F14] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-mono text-[#6E5D4B]">
          <div>
            © 2026 KARIGAR. Hack Summit 7.0 Submission. All Rights Reserved.
          </div>
          <div className="flex items-center gap-1 font-serif text-[#A8967D]">
            Crafted for the master hands of Bharat • कौशलं बलम्
          </div>
        </div>
      </div>
    </footer>
  );
}