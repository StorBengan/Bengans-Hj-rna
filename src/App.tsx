/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import React, { useState } from 'react';
import BrainViewer from './BrainViewer';
import { BrainRegion } from './constants';
import { motion, AnimatePresence } from 'motion/react';
import { Brain, Info, Activity, Layers } from 'lucide-react';

export default function App() {
  const [selectedRegion, setSelectedRegion] = useState<BrainRegion | null>(null);

  return (
    <div className="min-h-screen bg-[#050505] text-neutral-100 font-sans selection:bg-neutral-100 selection:text-black">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-20 p-6 flex justify-between items-center pointer-events-none">
        <div className="pointer-events-auto">
          <div className="flex items-center gap-3 mb-1">
            <Brain className="w-8 h-8 text-neutral-100" />
            <h1 className="text-2xl font-bold tracking-tighter uppercase italic serif">Cerebral Atlas</h1>
          </div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-mono">Interactive Neural Visualization v1.0</p>
        </div>

        <div className="pointer-events-auto flex gap-4">
          <div className="px-4 py-2 bg-neutral-900/80 backdrop-blur-md border border-neutral-800 rounded-full text-[10px] uppercase tracking-widest flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
            System Active
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="h-screen relative overflow-hidden">
        {/* 3D Viewport - Full Screen */}
        <div className="absolute inset-0 z-0 bg-black">
          <BrainViewer onRegionSelect={setSelectedRegion} />
          
          {/* Viewport Overlay Info */}
          <div className="absolute bottom-8 left-8 z-10 pointer-events-none hidden md:block">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-neutral-500 font-mono">
                <Layers className="w-3 h-3" />
                <span>Perspective: Orthographic</span>
              </div>
              <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-neutral-500 font-mono">
                <Activity className="w-3 h-3" />
                <span>Rendering: PBR High</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Info Panel */}
        <AnimatePresence>
          {selectedRegion && (
            <motion.aside
              initial={{ opacity: 0, x: 40, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="absolute top-24 right-8 bottom-8 w-full md:w-[400px] bg-black/40 backdrop-blur-xl border border-neutral-800/50 rounded-3xl z-30 flex flex-col overflow-hidden shadow-2xl shadow-black/50"
            >
              <div className="p-8 flex-1 overflow-y-auto scrollbar-hide">
                <div className="space-y-8">
                  <div className="relative">
                    <button 
                      onClick={() => setSelectedRegion(null)}
                      className="absolute -top-2 -right-2 p-2 text-neutral-500 hover:text-neutral-100 transition-colors"
                    >
                      <Layers className="w-4 h-4 rotate-45" />
                    </button>
                    <span className="text-[10px] uppercase tracking-[0.4em] text-neutral-500 font-mono block mb-4">Neural Segment</span>
                    <h2 className="text-4xl font-light italic serif tracking-tight mb-2 leading-tight">{selectedRegion.name}</h2>
                    <div className="h-px w-24 bg-neutral-100/20 mb-6" />
                  </div>

                  <div className="space-y-6">
                    <section>
                      <h3 className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono mb-3 flex items-center gap-2">
                        <Activity className="w-3 h-3" /> Function
                      </h3>
                      <p className="text-lg text-neutral-200 font-medium leading-tight">
                        {selectedRegion.function}
                      </p>
                    </section>

                    <section>
                      <h3 className="text-[10px] uppercase tracking-widest text-neutral-500 font-mono mb-3 flex items-center gap-2">
                        <Info className="w-3 h-3" /> Analysis
                      </h3>
                      <p className="text-neutral-400 leading-relaxed text-sm">
                        {selectedRegion.description}
                      </p>
                    </section>
                  </div>

                  <div className="pt-8 border-t border-neutral-800/30">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                        <span className="text-[9px] uppercase tracking-widest text-neutral-600 font-mono block mb-1">Density</span>
                        <span className="text-sm font-mono tracking-tighter">98.4%</span>
                      </div>
                      <div className="p-4 bg-white/5 border border-white/5 rounded-2xl">
                        <span className="text-[9px] uppercase tracking-widest text-neutral-600 font-mono block mb-1">Load</span>
                        <span className="text-sm font-mono tracking-tighter">Optimal</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-neutral-800/30 bg-black/20">
                <div className="flex justify-between items-center">
                  <div className="text-[9px] uppercase tracking-widest text-neutral-600 font-mono">
                    HCP Dataset v4.2
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-1 h-1 rounded-full bg-neutral-700" />
                    <div className="w-1 h-1 rounded-full bg-neutral-700" />
                    <div className="w-1 h-1 rounded-full bg-neutral-700" />
                  </div>
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>

        {/* Empty State Hint */}
        {!selectedRegion && (
          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 px-6 py-3 bg-neutral-900/40 backdrop-blur-md border border-neutral-800/50 rounded-full"
            >
              <div className="w-2 h-2 rounded-full bg-neutral-500 animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.2em] text-neutral-400 font-mono">Select region for analysis</span>
            </motion.div>
          </div>
        )}
      </main>
    </div>
  );
}
