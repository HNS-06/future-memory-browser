/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Sun as SunIcon, Sparkles, Binary, Zap } from 'lucide-react';
import { FUTURE_GOALS } from '../constants';

import { Memory } from '../types';

interface FutureZoneProps {
  memories?: Memory[];
  key?: React.Key;
}

export default function FutureZone({ memories = [] }: FutureZoneProps) {
  // Use AI generated memories if available, otherwise fallback to constants
  const mainGoal = memories[0] || FUTURE_GOALS[0];
  const sideGoal = memories[1] || FUTURE_GOALS[1];

  return (
    <motion.section 
      initial="hidden"
      animate="show"
      variants={{
        hidden: { opacity: 0 },
        show: {
          opacity: 1,
          transition: {
            staggerChildren: 0.15
          }
        }
      }}
      className="max-w-7xl mx-auto py-10 no-scrollbar space-y-10"
    >
      <motion.div 
        variants={{
          hidden: { opacity: 0, x: -20 },
          show: { opacity: 1, x: 0 }
        }}
        className="space-y-2 border-l-4 border-line pl-6"
      >
        <span className="label-text">Sector Identification: Omega</span>
        <h1 className="text-5xl font-mono font-black uppercase tracking-tighter">The Future Zone</h1>
        <p className="text-sm font-sans opacity-70 max-w-2xl">
          Visualizing probable timelines and high-energy goal projections. Memories yet to be lived, shimmering in the dawn of causality.
        </p>
      </motion.div>

      <motion.div 
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0 }
        }}
        className="grid grid-cols-1 md:grid-cols-12 border border-line"
      >
        <div className="md:col-span-8 group border-r border-line bg-surface-high/20">
          <div className="p-8 h-full flex flex-col justify-end min-h-[400px] relative overflow-hidden group">
            <img 
              src={mainGoal.imageUrl} 
              alt={mainGoal.title}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover grayscale opacity-40 mix-blend-multiply transition-all duration-1000 group-hover:scale-105" 
            />
            <div className="relative z-20">
              <span className="label-text text-primary">Goal Projection — {mainGoal.date}</span>
              <h2 className="text-3xl font-mono font-black uppercase mt-1">{mainGoal.title}</h2>
              <p className="text-xs font-sans opacity-70 max-w-md mt-2">{mainGoal.description}</p>
              <div className="flex gap-4 mt-6">
                <button className="brutal-btn brutal-btn-primary">Explore Trajectory</button>
                <button className="brutal-btn">Manifest</button>
              </div>
            </div>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col">
          <div className="p-6 border-b border-line hover:bg-surface-high transition-colors">
            <div className="flex justify-between items-start mb-4">
              <SunIcon className="w-6 h-6" />
              <span className="label-text">Prob: {sideGoal.probability}</span>
            </div>
            <h3 className="text-lg font-mono font-bold uppercase">{sideGoal.title}</h3>
            <p className="text-[11px] opacity-70 mt-1">{sideGoal.description}</p>
          </div>

          <div className="p-6 bg-surface-high/40 space-y-4">
            <span className="label-text">Uncertain Path: Deviation</span>
            <div className="space-y-1">
              <div className="h-4 bg-background border border-line relative overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '33%' }}
                  transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                  className="h-full bg-line opacity-20" 
                />
              </div>
              <div className="flex justify-between font-mono text-[9px] uppercase font-bold">
                 <span>Fluidity Index</span>
                 <span>33%</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div 
        variants={{
          hidden: { opacity: 0, y: 20 },
          show: { opacity: 1, y: 0 }
        }}
        className="grid grid-cols-1 md:grid-cols-3 border border-line"
      >
        <div className="p-8 border-r border-line flex flex-col items-center text-center gap-4">
            <div className="w-12 h-12 border border-line flex items-center justify-center">
               <Sparkles className="w-6 h-6" />
            </div>
            <div className="space-y-1">
               <span className="label-text">Sync Probability</span>
               <div className="mono-value text-xl">12% ▲</div>
               <p className="text-[10px] opacity-60 px-4">Daily alignment with 'Pristine Future' profile.</p>
            </div>
         </div>
         <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2">
            <div className="p-8 border-r border-line hover:bg-surface-high transition-all">
               <div className="flex items-center gap-3 mb-4">
                 <Binary className="w-4 h-4" />
                 <span className="label-text">Possible Future</span>
               </div>
               <h4 className="font-mono font-bold uppercase text-sm">Digital Nomad Core</h4>
               <p className="text-[11px] opacity-70 mt-2 italic">Transitioning workspace to decentralized virtual environment.</p>
            </div>
            <div className="p-8 hover:bg-surface-high transition-all">
                <div className="flex items-center gap-3 mb-4">
                 <Zap className="w-4 h-4" />
                 <span className="label-text">Goal Projection</span>
               </div>
               <h4 className="font-mono font-bold uppercase text-sm">Marathon Completion</h4>
               <p className="text-[11px] opacity-70 mt-2 italic">Physical peak achieved. Running in Tokyo rain.</p>
            </div>
         </div>
      </motion.div>
    </motion.section>
  );
}
