/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { X, Share2, Heart } from 'lucide-react';
import { Memory } from '../types';

interface MemoryDetailModalProps {
  memory: Memory;
  onClose: () => void;
}

export default function MemoryDetailModal({ memory, onClose }: MemoryDetailModalProps) {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-ink/30 backdrop-blur-md flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.article 
        initial={{ scale: 0.9, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 10, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="bg-background border-4 border-line shadow-[12px_12px_0px_#141414] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-10 border-b-2 border-line bg-surface-high flex items-center justify-between px-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest">Archive_Entry_#{memory.id.slice(-6).toUpperCase()}</span>
          <button onClick={onClose} className="hover:bg-ink hover:text-background p-1 px-3 transition-colors font-mono font-bold cursor-pointer">X</button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar flex flex-col md:flex-row">
          <div className="md:w-1/2 border-r border-line bg-surface-high h-[300px] md:h-auto">
            <img 
               src={memory.imageUrl} 
               alt={memory.title}
               referrerPolicy="no-referrer"
               className="w-full h-full object-cover grayscale opacity-90"
            />
          </div>

          <div className="md:w-1/2 flex flex-col">
            <div className="p-8 space-y-6">
              <div className="space-y-1">
                <span className="label-text">Entry Title</span>
                <h2 className="font-mono font-black text-2xl uppercase leading-tight">{memory.title}</h2>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <span className="label-text">Origin Date</span>
                    <div className="font-mono font-bold text-lg">{memory.date}</div>
                 </div>
                 <div>
                    <span className="label-text">Archival Zone</span>
                    <div className="font-mono font-bold text-lg uppercase">{memory.type}</div>
                 </div>
              </div>

              <div className="space-y-1">
                 <span className="label-text">Data Payload</span>
                 <p className="font-sans text-sm leading-relaxed text-ink/80">{memory.longDescription || memory.description}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-line pt-6">
                <div>
                   <span className="label-text">Neural Resonance</span>
                   <div className="font-mono text-xs font-bold text-primary uppercase">{memory.resonance}</div>
                </div>
                <div>
                   <span className="label-text">Data Fidelity</span>
                   <div className="font-mono text-xs font-bold text-primary uppercase">{memory.fidelity}</div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <button className="brutal-btn brutal-btn-primary py-4 text-sm font-bold">Initiate Neural Link</button>
                <div className="grid grid-cols-2 gap-3">
                   <button className="brutal-btn flex items-center justify-center gap-2"><Share2 className="w-4 h-4" /> Share</button>
                   <button className="brutal-btn flex items-center justify-center gap-2"><Heart className="w-4 h-4" /> Save</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}
