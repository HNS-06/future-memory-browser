/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { Memory } from '../types';

interface MemoryCardProps {
  memory: Memory;
  onClick: () => void;
  index: number;
  key?: string;
}

export default function MemoryCard({ memory, onClick, index }: MemoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4, borderColor: '#141414' }}
      transition={{ 
        delay: index * 0.05,
        type: "spring",
        stiffness: 260,
        damping: 20
      }}
      onClick={onClick}
      className="high-density-panel bg-background hover:bg-surface-high cursor-pointer transition-colors flex flex-col group overflow-hidden shadow-sm hover:shadow-md"
    >
      <div className="relative h-32 border-b border-line overflow-hidden">
        <img 
          src={memory.imageUrl} 
          alt={memory.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" 
        />
        <div className="absolute top-0 right-0 p-2">
           <span className="font-mono text-[9px] bg-ink text-background px-1 uppercase">{memory.type}</span>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2">
        <div className="flex justify-between items-start">
          <span className="label-text">{memory.date}</span>
          <span className="font-mono text-[9px] opacity-40">#{memory.id.slice(-4).toUpperCase()}</span>
        </div>
        
        <h3 className="font-mono font-bold text-sm uppercase leading-tight">
          {memory.title}
        </h3>
        
        <p className="text-[11px] leading-relaxed opacity-80 h-12 overflow-hidden">
          {memory.description}
        </p>

        <div className="mt-2 flex flex-wrap gap-1">
          {memory.tags.map(tag => (
            <span key={tag} className="border border-line font-mono text-[8px] px-1 uppercase opacity-60">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
