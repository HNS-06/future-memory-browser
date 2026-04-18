/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus } from 'lucide-react';
import { Memory, ViewState } from './types';
import { api, socket } from './services/api';
import TopNav from './components/TopNav';
import BottomNav from './components/BottomNav';
import MemoryCard from './components/MemoryCard';
import MemoryDetailModal from './components/MemoryDetailModal';
import AddMemoryModal from './components/AddMemoryModal';
import FutureZone from './components/FutureZone';
import { TimelineScrubber, MiniMap } from './components/Widgets';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewState>('present');
  const [selectedMemory, setSelectedMemory] = useState<Memory | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [memories, setMemories] = useState<Memory[]>([]);
  const [systemLogs, setSystemLogs] = useState<{time: string, msg: string}[]>([
    { time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }), msg: 'System initialized' }
  ]);

  useEffect(() => {
    const cached = localStorage.getItem('memories_cache');
    if (cached) {
      setMemories(JSON.parse(cached));
    }
    
    api.getMemories().then(data => {
      setMemories(data);
      localStorage.setItem('memories_cache', JSON.stringify(data));
    }).catch(err => console.error("Failed to fetch memories", err));

    socket.on('memory_added', (newMem: Memory) => {
      setMemories(prev => {
        const updated = [newMem, ...prev];
        localStorage.setItem('memories_cache', JSON.stringify(updated));
        return updated;
      });
    });

    socket.on('system_log', (msg: string) => {
      setSystemLogs(prev => [
        { time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }), msg },
        ...prev
      ].slice(0, 50));
    });

    return () => {
      socket.off('memory_added');
      socket.off('system_log');
    };
  }, []);

  const filteredMemories = useMemo(() => {
    if (currentView === 'map') return memories;
    return memories.filter(m => m.type === currentView);
  }, [currentView, memories]);

  const handleAddMemory = async (text: string) => {
    const memoryData: Partial<Memory> = {
      title: 'Current Reflection',
      description: text.length > 50 ? text.substring(0, 50) + '...' : text,
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      tags: ['New', 'Personal'],
      imageUrl: 'https://images.unsplash.com/photo-1511447333015-45b65e60f6d5?auto=format&fit=crop&q=80&w=800',
      type: 'present',
      longDescription: text,
      resonance: 'Curious',
      fidelity: 'Synthetic Node',
      synchronization: '100% Personal'
    };
    
    try {
      await api.addMemory(memoryData);
      setSystemLogs(prev => [{ time: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit' }), msg: 'New memory stream detected' }, ...prev].slice(0, 50));
    } catch (err) {
      console.error(err);
    }
    setIsAdding(false);
  };

  return (
    <div className="relative h-screen w-full flex flex-col bg-background selection:bg-primary/30 selection:text-primary">
      <TopNav currentView={currentView} setView={setCurrentView} />

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar (BottomNav renamed/repurposed) */}
        <BottomNav currentView={currentView} setView={setCurrentView} />

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col border-r border-line bg-background overflow-hidden">
          {/* Top Stats Row */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-4 border-b border-line min-h-[100px]"
          >
            <div className="p-4 border-r border-line flex flex-col justify-between hover:bg-surface-high transition-colors">
              <span className="label-text">Total Archival Nodes</span>
              <motion.span 
                key={memories.length}
                initial={{ scale: 1.2, color: '#2563EB' }}
                animate={{ scale: 1, color: '#141414' }}
                className="mono-value text-2xl"
              >
                {memories.length}
              </motion.span>
            </div>
            <div className="p-4 border-r border-line flex flex-col justify-between hover:bg-surface-high transition-colors">
              <span className="label-text">Current Focus</span>
              <span className="mono-value text-2xl uppercase transition-all duration-300">{currentView}</span>
            </div>
            <div className="p-4 border-r border-line flex flex-col justify-between hover:bg-surface-high transition-colors">
              <span className="label-text">Sync Efficiency</span>
              <span className="mono-value text-2xl">98.2%</span>
            </div>
            <div className="p-4 flex flex-col justify-between hover:bg-surface-high transition-colors">
              <span className="label-text">Causality Index</span>
              <span className="mono-value text-2xl flex items-center gap-2">
                Stable
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              </span>
            </div>
          </motion.div>

          {/* Dynamic Content */}
          <div className="flex-1 overflow-auto relative p-6 no-scrollbar">
            <AnimatePresence mode="wait">
              {currentView === 'future' ? (
                <FutureZone key="future" memories={memories.filter((m: Memory) => m.type === 'future')} />
              ) : (
                <motion.div 
                  key={currentView}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                  {filteredMemories.map((memory, i) => (
                    <MemoryCard 
                      key={memory.id} 
                      memory={memory} 
                      index={i} 
                      onClick={() => setSelectedMemory(memory)} 
                    />
                  ))}
                  {filteredMemories.length === 0 && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="col-span-full py-20 text-center opacity-40 font-mono text-sm uppercase"
                    >
                      No data streams detected in this sector
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Bottom Shelf (Widgets) */}
          <div className="grid grid-cols-2 border-t border-line min-h-[150px]">
            <div className="p-4 border-r border-line">
              <span className="label-text">Temporal Scrubber</span>
              <div className="mt-2 h-16 border border-line border-dashed relative flex items-center px-4">
                <div className="absolute left-1/4 w-[1px] h-8 bg-line opacity-20" />
                <div className="absolute left-1/2 w-[1px] h-8 bg-line opacity-20" />
                <div className="absolute left-3/4 w-[1px] h-8 bg-line opacity-20" />
                <div className="w-full h-[1px] bg-line opacity-10" />
                <div className="w-4 h-4 bg-ink rounded-full absolute left-1/3 -translate-x-1/2" />
              </div>
            </div>
            <div className="p-4">
              <span className="label-text">Spatial Coordinates</span>
              <div className="mt-2 h-16 border border-line border-dashed flex items-center justify-around gap-2 px-2">
                <div className="h-6 flex-1 bg-ink opacity-10" />
                <div className="h-10 flex-1 bg-ink opacity-20" />
                <div className="h-4 flex-1 bg-ink opacity-5" />
                <div className="h-8 flex-1 bg-ink opacity-15" />
              </div>
            </div>
          </div>
        </main>

        {/* Right Info Panel */}
        <aside className="w-80 bg-surface-high flex flex-col p-5 gap-6">
          <div className="flex flex-col gap-2">
            <div className="font-mono text-[12px] font-bold uppercase border-b border-line pb-2">Activity Log</div>
            <div className="flex flex-col gap-3 font-mono text-[11px] h-64 overflow-y-auto no-scrollbar">
              {systemLogs.map((log, i) => (
                <div key={i} className="border-l-2 border-line pl-3">
                  <span className="opacity-50">{log.time}</span> {log.msg}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <div className="font-mono text-[12px] font-bold uppercase border-b border-line pb-2">System Meta</div>
            <div className="font-mono text-[11px] opacity-80 leading-relaxed">
              Kernel: 5.15.0-arch-1<br />
              Memory: 64GB DDR4<br />
              Zone: US-EAST-1<br />
              Provider: AIS_CLOUD
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-3">
            <button 
              onClick={() => setIsAdding(true)}
              className="brutal-btn brutal-btn-primary flex items-center justify-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Seed New Memory
            </button>
            <button className="brutal-btn">Reboot Cluster</button>
            <button className="brutal-btn">Export Logs</button>
          </div>
        </aside>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {selectedMemory && (
          <MemoryDetailModal 
            memory={selectedMemory} 
            onClose={() => setSelectedMemory(null)} 
          />
        )}
        {isAdding && (
          <AddMemoryModal 
            onClose={() => setIsAdding(false)} 
            onSubmit={handleAddMemory}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
