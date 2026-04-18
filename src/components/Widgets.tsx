/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Map as MapIcon } from 'lucide-react';

export function TimelineScrubber() {
  return (
    <div className="fixed bottom-32 left-10 z-40 glass-panel p-4 rounded-xl w-64 shadow-2xl">
      <div className="flex justify-between items-center mb-3">
        <span className="font-label text-[10px] uppercase text-primary font-bold">Temporal Focus</span>
        <span className="font-label text-[10px] uppercase text-on-surface-variant">2020 — 2045</span>
      </div>
      <div className="relative h-8 flex items-center">
        <div className="absolute w-full h-[2px] bg-white/10" />
        <div className="absolute left-1/4 w-[2px] h-4 bg-primary/40" />
        <div className="absolute left-1/2 w-[2px] h-4 bg-secondary/60" />
        <div className="absolute left-3/4 w-[2px] h-4 bg-tertiary/40" />
        <div className="absolute left-1/3 -translate-x-1/2 w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_rgba(129,236,255,0.8)] border-2 border-background" />
      </div>
      <div className="mt-2 flex justify-between text-[10px] font-label text-on-surface-variant">
        <span>PAST</span>
        <span>PRESENT</span>
        <span>FUTURE</span>
      </div>
    </div>
  );
}

export function MiniMap() {
  return (
    <div className="fixed bottom-32 right-10 z-40 w-48 aspect-square glass-panel rounded-2xl overflow-hidden shadow-2xl group border-2 border-primary/10">
      <div className="w-full h-full relative cursor-pointer">
        <img 
          src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=400" 
          alt="Spatial coordinates"
          className="w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-1000" 
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="w-4 h-4 bg-secondary rounded-full animate-ping opacity-75" />
            <div className="absolute inset-0 w-4 h-4 bg-secondary rounded-full border-2 border-white shadow-lg shadow-secondary/50" />
          </div>
        </div>
        <div className="absolute bottom-2 left-2 right-2 bg-background/80 backdrop-blur-md px-2 py-1 rounded text-[9px] font-label text-on-surface uppercase tracking-widest text-center border border-white/5">
          Spatial Coordinates
        </div>
      </div>
    </div>
  );
}
