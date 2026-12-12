"use client";

import { motion } from "framer-motion";
import { ThemeToggle } from "./ThemeToggle";
import { ShoppingBag } from "lucide-react";

export function Nav() {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-void/85 backdrop-blur-2xl"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan to-magenta flex items-center justify-center shadow-neon-cyan">
            <span className="font-bold text-void text-sm tracking-tighter">N</span>
          </div>
          <div className="flex flex-col">
            <span className="font-semibold tracking-tight text-sm leading-none">
              NoDAW Labs
            </span>
            <span className="text-[10px] text-white/40 tracking-widest uppercase">
              Atelier
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-9 text-sm text-white/55">
          <a href="#listening" className="hover:text-cyan transition-colors">
            Listening
          </a>
          <a href="#recording" className="hover:text-cyan transition-colors">
            Recording
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <a
            href="https://czs0pi-se.myshopify.com"
            target="_blank"
            rel="noopener noreferrer"
            className="relative p-2.5 rounded-xl border border-white/10 hover:border-cyan/40 transition-colors"
            aria-label="Open store"
          >
            <ShoppingBag className="w-4 h-4" />
          </a>
        </div>
      </div>
    </motion.header>
  );
}
