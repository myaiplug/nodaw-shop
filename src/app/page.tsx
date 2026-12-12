"use client";

import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { ProductCard } from "@/components/ProductCard";
import { Footer } from "@/components/Footer";
import { products } from "@/data/products";
import { motion } from "framer-motion";

export default function ShopPage() {
  const listening = products.filter((p) => p.category === "listening");
  const recording = products.filter((p) => p.category === "recording");
  const lifestyle = products.filter((p) => p.category === "lifestyle");

  return (
    <main className="min-h-screen bg-void text-white">
      <Nav />
      <Hero />

      <section className="border-y border-white/5 bg-panel/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-7 flex flex-wrap justify-center gap-10 md:gap-16 text-sm text-white/45">
          <span className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan" />
            Curated for creators
          </span>
          <span className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-magenta" />
            Premium dropship fulfillment
          </span>
          <span className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            High perceived value
          </span>
          <span className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-white/40" />
            No subscriptions
          </span>
        </div>
      </section>

      <section id="listening" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-cyan mb-3">
              Listening
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Sound that stays with you
            </h2>
            <p className="text-white/50 text-lg leading-relaxed">
              Over-ear isolation, true wireless freedom, portable reference, and
              open-ear awareness. Four tools for different modes of work and
              movement.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-7">
            {listening.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="recording" className="py-24 md:py-32 bg-panel/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-emerald-400 mb-3">
              Recording
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              Capture without friction
            </h2>
            <p className="text-white/50 text-lg leading-relaxed">
              A single high-quality USB condenser that removes the need for an
              interface when you just need clean, ready-to-use signal.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-7 max-w-3xl">
            {recording.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section id="lifestyle" className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-14 max-w-2xl"
          >
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-gold mb-3">
              Lifestyle
            </p>
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4">
              The desk deserves better
            </h2>
            <p className="text-white/50 text-lg leading-relaxed">
              Leather stands and isolation surfaces that make the workspace feel
              intentional instead of temporary.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-7 max-w-4xl">
            {lifestyle.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan/5 to-transparent" />
        <div className="relative max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-5">
            Build the setup that feels finished
          </h2>
          <p className="text-white/55 mb-10 max-w-lg mx-auto text-lg">
            Every piece is chosen for perceived quality, real utility, and the
            kind of presence that matches the software tools already under the
            NoDAW name.
          </p>
          <a
            href="#listening"
            className="inline-flex items-center gap-2.5 px-9 py-4 rounded-2xl bg-gradient-to-r from-cyan to-magenta text-void font-semibold shadow-neon-cyan hover:opacity-95 transition-opacity"
          >
            Start with Listening
          </a>
        </div>
      </section>

      <Footer />
    </main>
  );
}
