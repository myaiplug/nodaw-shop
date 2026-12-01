"use client";

import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";
import { products } from "@/data/products";
import { motion } from "framer-motion";

export default function ShopPage() {
  const software = products.filter((p) => p.category === "software");
  const toolkit = products.filter((p) => p.category === "toolkit");
  const utility = products.filter((p) => p.category === "utility");

  return (
    <main className="min-h-screen bg-void text-white">
      <Nav />
      <Hero />

      <section className="border-y border-white/5 bg-panel/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap justify-center gap-8 md:gap-14 text-sm text-white/50">
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
            Live Shopify checkout
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-magenta" />
            One-time licenses only
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            Local processing first
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            Instant digital delivery
          </span>
        </div>
      </section>

      <section id="software" className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
              Core Studio Tools
            </h2>
            <p className="text-white/50 max-w-xl">
              Local AI stem separation and professional release QC. Built for
              producers who keep their audio private and their licenses permanent.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {software.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
            {toolkit.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i + software.length} />
            ))}
          </div>
        </div>
      </section>

      <section id="utilities" className="py-20 md:py-28 bg-panel/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">
              Utilities & Processors
            </h2>
            <p className="text-white/50 max-w-xl">
              Precision tools for 432 Hz retuning, chopped & screwed workflows,
              and drag-and-render processing. All one-time unlocks.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {utility.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
            Ready to own your tools?
          </h2>
          <p className="text-white/55 mb-8 max-w-lg mx-auto">
            No monthly fees. No cloud lock-in. Production-grade software that
            stays yours.
          </p>
          <a
            href="https://czs0pi-se.myshopify.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-cyan to-magenta text-void font-semibold shadow-neon-cyan hover:opacity-95 transition-opacity"
          >
            Open Full Shopify Store
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
