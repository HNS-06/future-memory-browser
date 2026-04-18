/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { History, Sparkles, Sun, Map as MapIcon } from 'lucide-react';
import { ViewState } from '../types';

interface BottomNavProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export default function BottomNav({ currentView, setView }: BottomNavProps) {
  const items = [
    { label: 'Past', value: 'past' as ViewState, icon: History, short: 'PS' },
    { label: 'Present', value: 'present' as ViewState, icon: Sparkles, short: 'PR' },
    { label: 'Future', value: 'future' as ViewState, icon: Sun, short: 'FT' },
    { label: 'Map', value: 'map' as ViewState, icon: MapIcon, short: 'MP' },
  ];

  return (
    <nav className="w-20 border-r border-line flex flex-col items-center py-6 gap-6 bg-background">
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = currentView === item.value;
        return (
          <button
            key={item.value}
            onClick={() => setView(item.value)}
            title={item.label}
            className={`w-12 h-12 border border-line flex flex-col items-center justify-center transition-all duration-100 cursor-pointer ${
              isActive 
                ? 'bg-ink text-background' 
                : 'hover:bg-ink hover:text-background'
            }`}
          >
            <Icon className="w-5 h-5" />
            <span className="text-[9px] font-mono font-bold mt-1 tracking-tighter">{item.short}</span>
          </button>
        );
      })}
    </nav>
  );
}
