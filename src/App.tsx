/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { motion } from 'motion/react';
import { Music2, Gamepad2, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen py-12 px-6 bg-[#050505] selection:bg-cyan-500/30">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-[400px] h-[400px] bg-cyan-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] bg-fuchsia-600/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col items-center mb-16">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex items-center gap-2 mb-4"
          >
            <Zap className="w-6 h-6 text-cyan-400 fill-current" />
            <span className="font-mono text-xs uppercase tracking-[0.4em] text-cyan-400 font-bold">
              Hyper-Stream
            </span>
          </motion.div>
          <motion.h1 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-6xl md:text-8xl font-display font-black tracking-tighter text-white text-center"
          >
            NEON<span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-fuchsia-400">PULSE</span>
          </motion.h1>
          <p className="mt-4 text-zinc-500 font-medium text-lg text-center max-w-sm">
            Play Snake to the rhythm of AI-generated beats.
          </p>
        </header>

        {/* Console Interface */}
        <div className="grid lg:grid-cols-[1fr_2fr_1fr] gap-12 items-start justify-center">
          
          {/* Left Column - Music Info/Meta (Hidden on small) */}
          <section className="hidden lg:flex flex-col gap-8 sticky top-12">
            <div className="p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-md">
              <div className="flex items-center gap-3 mb-4 text-cyan-400">
                <Music2 className="w-5 h-5" />
                <h2 className="font-display font-bold uppercase tracking-wider text-sm">Now Playing</h2>
              </div>
              <p className="text-zinc-400 text-xs leading-relaxed">
                Experience the first integration of neural-generated audio with classic retro mechanics. Best played with headphones.
              </p>
            </div>
            
            <div className="p-1 rounded-2xl bg-gradient-to-br from-white/10 to-transparent">
              <div className="p-6 rounded-2xl bg-[#090909] h-full flex flex-col justify-between">
                <h3 className="text-zinc-500 text-[10px] uppercase tracking-widest font-bold mb-4">Instructions</h3>
                <ul className="space-y-3 text-xs text-zinc-400 font-medium">
                  <li className="flex gap-2">
                    <span className="text-cyan-500">01</span>
                    <span>Start the music to sync your flow.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-500">02</span>
                    <span>Navigate the neon void using arrows.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-cyan-500">03</span>
                    <span>Avoid your own trail and the digital walls.</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Primary View - Game */}
          <section className="flex justify-center order-first lg:order-none">
            <SnakeGame />
          </section>

          {/* Right Column - Music Controller */}
          <section className="flex justify-center sticky top-12">
            <div className="p-8 rounded-3xl bg-white/[0.03] border border-white/10 backdrop-blur-xl shadow-inner">
               <MusicPlayer />
            </div>
          </section>

        </div>

        {/* Footer */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-600 font-mono text-[10px] uppercase tracking-widest">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-pulse" />
                <span>Network: Connected</span>
            </div>
            <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                <span>Audio: Live</span>
            </div>
          </div>
          <div>
            Design v1.0.4 {new Date().getFullYear()} — Built with Lucide & Motion
          </div>
        </footer>
      </main>
    </div>
  );
}
