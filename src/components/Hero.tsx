"use client";

import { motion } from "framer-motion";
import { ArrowRight, Shield, Cpu, Infinity } from "lucide-react";

const STEMS = [
  { name: "VOCALS", color: "bg-purple-500", width: "78%", lufs: "-14.2" },
  { name: "DRUMS", color: "bg-red-500", width: "92%", lufs: "-13.5" },
  { name: "BASS", color: "bg-blue-500", width: "65%", lufs: "-11.5" },
  { name: "GUITAR", color: "bg-orange-500", width: "71%", lufs: "-15.3" },
  { name: "PIANO", color: "bg-emerald-500", width: "58%", lufs: "-16.1" },
  { name: "OTHER", color: "bg-yellow-500", width: "84%", lufs: "-17.0" },
];

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 pb-16 overflow-hidden">
      <div className="absolute inset-0 grid-overlay opacity-30" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-cyan/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-magenta/10 blur-[100px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-cyan/30 bg-cyan/5 text-cyan text-xs font-medium tracking-wide"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-cyan animate-pulse" />
              ONE-TIME PURCHASE · LIFETIME ACCESS
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]"
            >
              <span className="metal-text">Local.</span>
              <br />
              <span className="text-white">Private.</span>
              <br />
              <span className="glow-cyan text-cyan">Permanent.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-white/60 max-w-md leading-relaxed"
            >
              Premium local audio tools for producers who refuse the subscription
              tax. Stem separation, analysis, retuning, and creator workflows —
              all designed to stay on your machine.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <a
                href="https://czs0pi-se.myshopify.com/products/liminal-ai-stem-splitter"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan to-cyan-dim text-void font-semibold shadow-neon-cyan hover:shadow-[0_0_30px_#00F0FF60] transition-shadow"
              >
                Get Liminal StemSplit
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#software"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl border border-white/15 text-white/80 hover:border-white/30 hover:text-white transition-colors"
              >
                Browse all tools
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-wrap gap-6 pt-4 text-sm text-white/40"
            >
              <div className="flex items-center gap-2">
                <Shield className="w-4 h-4 text-cyan" />
                100% local processing
              </div>
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-magenta" />
                No cloud required
              </div>
              <div className="flex items-center gap-2">
                <Infinity className="w-4 h-4 text-gold" />
                Lifetime updates
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan/15 via-transparent to-magenta/15 blur-2xl" />

              <div className="relative h-full rounded-3xl border border-white/10 bg-graphite/95 backdrop-blur-xl shadow-panel p-6 flex flex-col">
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-cyan to-magenta flex items-center justify-center">
                      <span className="text-void font-bold text-sm">L</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold">Liminal StemSplit</div>
                      <div className="text-[10px] text-white/40 font-mono">
                        LOCAL · WINDOWS
                      </div>
                    </div>
                  </div>
                  <div className="px-2.5 py-1 rounded text-[10px] font-medium bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                    READY
                  </div>
                </div>

                <div className="flex-1 space-y-2.5">
                  {STEMS.map((stem) => (
                    <div key={stem.name} className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${stem.color} shrink-0`} />
                      <div className="flex-1 h-7 rounded-md bg-void/90 overflow-hidden relative border border-white/5">
                        <div
                          className={`absolute inset-y-0 left-0 ${stem.color}/50 rounded-md`}
                          style={{ width: stem.width }}
                        />
                        <div className="absolute inset-0 flex items-center gap-px px-1.5 opacity-60">
                          {Array.from({ length: 28 }).map((_, i) => (
                            <div
                              key={i}
                              className={`w-0.5 rounded-full ${stem.color}`}
                              style={{
                                height: `${25 + ((i * 17 + stem.name.length * 7) % 55)}%`,
                              }}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="text-[10px] font-mono text-white/40 w-11 text-right shrink-0">
                        {stem.lufs}
                      </div>
                      <div className="flex gap-1 shrink-0">
                        <div className="w-5 h-5 rounded bg-white/5 flex items-center justify-center text-[8px] text-white/35 font-medium">
                          S
                        </div>
                        <div className="w-5 h-5 rounded bg-white/5 flex items-center justify-center text-[8px] text-white/35 font-medium">
                          M
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-white/30 font-mono">
                  <span>6 STEMS · 24-BIT</span>
                  <span>NO CLOUD · NO SUB</span>
                </div>
              </div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-3 -right-3 px-4 py-2 rounded-xl bg-panel border border-cyan/35 shadow-neon-cyan text-sm font-semibold"
              >
                $29 one-time
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
