"use client";

import { motion } from "framer-motion";
import { ExternalLink, Check } from "lucide-react";
import type { Product } from "@/data/products";
import { cn } from "@/lib/utils";

const accentMap = {
  cyan: {
    border: "border-cyan/25 hover:border-cyan/50",
    badge: "bg-cyan text-void",
    bar: "bg-cyan",
    icon: "text-cyan",
  },
  magenta: {
    border: "border-magenta/25 hover:border-magenta/50",
    badge: "bg-magenta text-void",
    bar: "bg-magenta",
    icon: "text-magenta",
  },
  gold: {
    border: "border-gold/30 hover:border-gold/60",
    badge: "bg-gold text-void",
    bar: "bg-gold",
    icon: "text-gold",
  },
  emerald: {
    border: "border-emerald-400/25 hover:border-emerald-400/50",
    badge: "bg-emerald-400 text-void",
    bar: "bg-emerald-400",
    icon: "text-emerald-400",
  },
};

export function ProductCard({
  product,
  index,
}: {
  product: Product;
  index: number;
}) {
  const a = accentMap[product.accent];

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.55,
        delay: index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -5 }}
      className={cn(
        "group relative flex flex-col rounded-2xl border bg-panel/90 backdrop-blur-sm overflow-hidden transition-colors",
        a.border
      )}
    >
      <div className="relative h-36 bg-void overflow-hidden">
        <div className="absolute inset-0 grid-overlay opacity-50" />
        <div
          className={cn(
            "absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t opacity-40",
            product.accent === "cyan" && "from-cyan/30",
            product.accent === "magenta" && "from-magenta/30",
            product.accent === "gold" && "from-gold/25",
            product.accent === "emerald" && "from-emerald-400/25"
          )}
        />

        <div className="absolute inset-4 rounded-xl border border-white/10 bg-graphite/95 p-3 flex flex-col justify-between">
          <div className="flex items-center gap-2">
            <div className={cn("w-2 h-2 rounded-full", a.bar)} />
            <div className="h-1.5 w-20 rounded-full bg-white/15" />
            <div className="ml-auto h-1.5 w-10 rounded-full bg-white/10" />
          </div>

          <div className="space-y-1.5 mt-2">
            {[0.85, 0.7, 0.92, 0.55, 0.78].map((w, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className={cn("h-1.5 rounded-full opacity-80", a.bar)}
                  style={{ width: `${w * 100}%` }}
                />
                <div className="h-1.5 w-6 rounded bg-white/10 shrink-0" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mt-2 text-[9px] font-mono text-white/30">
            <span>LOCAL</span>
            <span>ONE-TIME</span>
          </div>
        </div>

        {product.badge && (
          <div
            className={cn(
              "absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider",
              a.badge
            )}
          >
            {product.badge}
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 gap-4">
        <div>
          <h3 className="font-semibold text-[17px] leading-snug tracking-tight group-hover:text-white transition-colors">
            {product.name}
          </h3>
          <p className="mt-2 text-sm text-white/55 leading-relaxed">
            {product.tagline}
          </p>
        </div>

        <ul className="space-y-2 flex-1">
          {product.features.slice(0, 4).map((f) => (
            <li
              key={f}
              className="flex items-start gap-2.5 text-[13px] text-white/60"
            >
              <Check className={cn("w-3.5 h-3.5 mt-0.5 shrink-0", a.icon)} />
              <span>{f}</span>
            </li>
          ))}
        </ul>

        <div className="flex items-center justify-between pt-4 border-t border-white/5">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-bold tracking-tight">
              {product.price}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-white/30 line-through">
                {product.originalPrice}
              </span>
            )}
          </div>
          <a
            href={product.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-semibold transition-all bg-white/5 border border-white/10 hover:bg-white hover:text-void hover:border-transparent"
          >
            Buy
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.article>
  );
}
