"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("nodaw-theme");
    if (stored === "light") {
      setDark(false);
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    }
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    if (next) {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
      localStorage.setItem("nodaw-theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      document.documentElement.classList.add("light");
      localStorage.setItem("nodaw-theme", "light");
    }
  };

  return (
    <button
      onClick={toggle}
      className="relative w-12 h-7 rounded-full bg-panel border border-white/10 flex items-center px-1 transition-colors hover:border-cyan/40"
      aria-label="Toggle theme"
    >
      <motion.div
        className="absolute w-5 h-5 rounded-full bg-gradient-to-br from-cyan to-magenta flex items-center justify-center shadow-neon-cyan"
        animate={{ x: dark ? 0 : 20 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        {dark ? (
          <Moon className="w-3 h-3 text-void" />
        ) : (
          <Sun className="w-3 h-3 text-void" />
        )}
      </motion.div>
    </button>
  );
}
