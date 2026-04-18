/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, User } from 'lucide-react';
import { ViewState } from '../types';

interface TopNavProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export default function TopNav({ currentView, setView }: TopNavProps) {
  const navItems: { label: string; value: ViewState }[] = [
    { label: 'Past', value: 'past' },
    { label: 'Present', value: 'present' },
    { label: 'Future', value: 'future' },
  ];

  return (
    <nav className="h-[60px] border-b-2 border-line flex items-center justify-between px-5 bg-background">
      <div className="flex items-center gap-2">
        <span 
          className="font-mono font-black text-lg letter-tight uppercase cursor-pointer"
          onClick={() => setView('present')}
        >
          CORE_MEMORY_v2.0
        </span>
      </div>
      
      <div className="flex items-center gap-6 font-mono text-[11px] uppercase font-bold">
        {navItems.map((item) => (
          <button
            key={item.value}
            onClick={() => setView(item.value)}
            className={`cursor-pointer transition-all duration-200 border border-transparent px-2 py-1 ${
              currentView === item.value 
                ? 'bg-ink text-background' 
                : 'hover:border-line'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-6 font-mono text-[11px]">
        <div className="hidden sm:flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            <span className="opacity-80 uppercase font-bold tracking-tight">System: Optimal</span>
          </div>
          <div className="opacity-60">Uptime: 142:12:05</div>
        </div>
        <button className="flex items-center gap-2 border border-line px-3 py-1 hover:bg-ink hover:text-background transition-all">
          <User className="w-4 h-4" />
          <span className="font-bold uppercase tracking-tight">Admin</span>
        </button>
      </div>
    </nav>
  );
}
