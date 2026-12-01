export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  originalPrice?: string;
  category: "software" | "utility" | "toolkit";
  platform: "shopify";
  href: string;
  badge?: string;
  features: string[];
  accent: "cyan" | "magenta" | "gold" | "emerald";
};

export const products: Product[] = [
  {
    id: "liminal-stemsplit",
    name: "Liminal™ AI Stem Splitter",
    tagline:
      "Local vocal and instrument separation on Windows. Your source files never leave the machine.",
    price: "$29",
    originalPrice: "$49",
    category: "software",
    platform: "shopify",
    href: "https://czs0pi-se.myshopify.com/products/liminal-ai-stem-splitter",
    badge: "BESTSELLER",
    features: [
      "Local processing only",
      "Free 2-STEM entry point",
      "PRO expanded stem workflow",
      "No DAW required",
      "One-time purchase",
    ],
    accent: "cyan",
  },
  {
    id: "coproducer-pro",
    name: "NoDAW CoProducer PRO",
    tagline:
      "Audio analysis, auto repair and release QC. Know what is wrong before you deliver.",
    price: "$29",
    category: "software",
    platform: "shopify",
    href: "https://czs0pi-se.myshopify.com/products/nodaw-coproducer-audio-quality-analyzer-repair-tool",
    badge: "PRO",
    features: [
      "LUFS, true peak, spectral balance",
      "Auto Repair + bleed/artifact scan",
      "Reference matching",
      "Batch QC + HTML reports",
      "One-time Windows license",
    ],
    accent: "magenta",
  },
  {
    id: "ai-toolkit",
    name: "NoDAW AI Creator Toolkit 3.0",
    tagline:
      "113+ categorized AI and creator tools plus local Windows automation workflows.",
    price: "$9",
    category: "toolkit",
    platform: "shopify",
    href: "https://czs0pi-se.myshopify.com/products/ai-creator-toolkit-3-0-113-ai-tools-160-local-automations",
    badge: "LAUNCH",
    features: [
      "125 searchable tools directory",
      "41 local Windows automations",
      "FFmpeg media workflows",
      "One-click setup",
      "Founder pricing",
    ],
    accent: "gold",
  },
  {
    id: "retune-432",
    name: "reTUNE[432]",
    tagline:
      "Exact 440 → 432 Hz conversion. Full-length processing + offline batch tools.",
    price: "$4",
    category: "utility",
    platform: "shopify",
    href: "https://czs0pi-se.myshopify.com/products/retune432-440-to-432-hz-audio-retuning-system",
    features: [
      "Web + Windows offline batch",
      "432 / 435 / 436 / 438 / custom",
      "24-bit clean WAV output",
      "Optional LUFS-aware export",
      "One-time unlock",
    ],
    accent: "emerald",
  },
  {
    id: "halfscrew",
    name: "HalfScrew Unlimited",
    tagline:
      "Full-length screwed WAV export. Local in the browser. No demo cut.",
    price: "$4",
    category: "utility",
    platform: "shopify",
    href: "https://czs0pi-se.myshopify.com/products/halfscrew-unlimited",
    features: [
      "Unlimited full-length export",
      "Browser-local processing",
      "No subscription",
      "One-time unlock",
    ],
    accent: "magenta",
  },
  {
    id: "screwai-drop",
    name: "ScrewAI™ Drop Processor",
    tagline:
      "Drag-and-render slowdown tool. Windows BAT workflow for instant chopped & screwed results.",
    price: "$5",
    category: "utility",
    platform: "shopify",
    href: "https://czs0pi-se.myshopify.com/products/screwai%E2%84%A2-drop-processor-bat-drag-audio-and-render",
    features: [
      "Drag audio → render",
      "Windows BAT workflow",
      "Local processing",
      "One-time purchase",
    ],
    accent: "cyan",
  },
];

export const platforms = [
  {
    name: "Shopify Store",
    description: "All digital tools + instant delivery",
    href: "https://czs0pi-se.myshopify.com",
  },
  {
    name: "NoDAW Labs",
    description: "Creator hub and product home",
    href: "https://www.nodawlabs.com",
  },
  {
    name: "GitHub",
    description: "Open tools and experiments",
    href: "https://github.com/myaiplug",
  },
];
