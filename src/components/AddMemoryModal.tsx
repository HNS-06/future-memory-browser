/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mic, Image as ImageIcon, MapPin, ArrowLeft, Smile, Sparkles, Zap, Moon } from 'lucide-react';
import { useState } from 'react';

interface AddMemoryModalProps {
  onClose: () => void;
  onSubmit: (text: string) => void;
}

export default function AddMemoryModal({ onClose, onSubmit }: AddMemoryModalProps) {
  const [text, setText] = useState('');

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-ink/30 backdrop-blur-md flex items-center justify-center p-4"
    >
      <motion.div 
        initial={{ scale: 0.9, rotateX: -10, opacity: 0 }}
        animate={{ scale: 1, rotateX: 0, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
        className="w-full max-w-2xl bg-background border-4 border-line shadow-[12px_12px_0px_#141414] flex flex-col"
      >
        <div className="h-10 border-b-2 border-line bg-surface-high flex items-center justify-between px-4">
          <span className="font-mono text-xs font-bold uppercase tracking-widest">New_Entry_Initialization</span>
          <button onClick={onClose} className="hover:bg-ink hover:text-background p-1 px-3 transition-colors font-mono font-bold cursor-pointer">X</button>
        </div>

        <div className="p-8 space-y-8">
          <div className="text-left space-y-2">
            <span className="label-text">Process Initiation</span>
            <h2 className="font-mono font-black text-2xl uppercase">Archive_Current_Node?</h2>
          </div>

          <div className="w-full relative">
            <span className="label-text mb-2 block">Data Buffer</span>
            <textarea 
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full bg-surface-high/30 border-2 border-line p-6 font-mono text-sm text-ink placeholder:text-ink/30 focus:outline-none focus:ring-0 min-h-[160px] resize-none" 
              placeholder="Awaiting input... system_ready"
            />
          </div>

          <div className="flex justify-between items-center w-full">
            <div className="flex items-center gap-4 text-ink/60">
              <button className="hover:text-primary transition-colors cursor-pointer"><Mic className="w-5 h-5" /></button>
              <button className="hover:text-primary transition-colors cursor-pointer"><ImageIcon className="w-5 h-5" /></button>
              <button className="hover:text-primary transition-colors cursor-pointer"><MapPin className="w-5 h-5" /></button>
            </div>
            <div className="flex gap-4">
               <button onClick={onClose} className="brutal-btn">Abort</button>
               <button 
                  onClick={() => onSubmit(text)}
                  className="brutal-btn brutal-btn-primary px-8"
                >
                  Confirm_Entry
                </button>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
