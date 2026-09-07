import React from 'react';
import { ShieldCheck, Heart } from 'lucide-react';
import { HACKATHON_INFO } from '../data/mockData';

export default function Footer({ onOpenDeck }) {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070A11] py-12 text-slate-400 text-xs">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1 */}
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-amber-500 flex items-center justify-center font-serif font-black text-slate-950 text-xl">
                क
              </div>
              <span className="font-serif text-xl font-bold text-white tracking-wider">KARIGAR</span>
            </div>
            <p className="text-slate-400 max-w-sm text-xs leading-relaxed">
              India's first AI-powered marketplace built to digitize the craft, culture, and business of over 30 Lakh+ PM Vishwakarma skilled artisans nationwide.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-amber-400/90 font-medium">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Aligned with Government of India MSME & PM Vishwakarma Initiative</span>
            </div>
          </div>

          {/* Col 2 */}
          <div>
            <h5 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Hack Summit 7.0</h5>
            <ul className="space-y-2 text-xs">
              <li><button onClick={onOpenDeck} className="hover:text-amber-300">Pitch Deck Slides</button></li>
              <li><span className="text-slate-500">Track: Open Innovation</span></li>
              <li><span className="text-slate-500">Team: Team Obsidians</span></li>
              <li><span className="text-slate-500">Aaruush '26 • SRM</span></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div>
            <h5 className="font-bold text-white text-xs uppercase tracking-wider mb-3">Team Obsidians</h5>
            <ul className="space-y-1 text-slate-300 text-xs">
              <li>Arpita Ghatge (Lead)</li>
              <li>Iha Srivastava (Eng / Design)</li>
              <li>Akshaya Kumar (AI / ML)</li>
              <li>Arnav Goel (Business / Ops)</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div>
            © 2026 KARIGAR. Hack Summit 7.0 Submission. All Rights Reserved.
          </div>
          <div className="flex items-center gap-1 text-slate-400">
            Crafted with <Heart className="w-3 h-3 text-amber-500 fill-amber-500 inline" /> for India's Master Artisans
          </div>
        </div>
      </div>
    </footer>
  );
}