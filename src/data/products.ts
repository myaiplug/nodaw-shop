export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  originalPrice?: string;
  category: "listening" | "recording" | "lifestyle";
  platform: "dropship";
  href: string;
  badge?: string;
  features: string[];
  accent: "cyan" | "magenta" | "gold" | "emerald" | "violet";
  description: string;
};

export const products: Product[] = [
  {
    id: "aether-anc",
    name: "Aether ANC Over-Ear",
    tagline: "Studio-grade silence. Reference detail. All-day comfort.",
    price: "$189",
    originalPrice: "$249",
    category: "listening",
    platform: "dropship",
    href: "#aether-anc",
    badge: "FLAGSHIP",
    features: [
      "Hybrid active noise cancellation",
      "40mm drivers, wide frequency response",
      "30-hour battery with fast charge",
      "Memory foam + protein leather cups",
      "Bluetooth 5.3 + multipoint",
    ],
    accent: "cyan",
    description:
      "Built for long sessions. Deep isolation when you need focus, transparent mode when you need the room. Tuned for modern production and critical listening.",
  },
  {
    id: "pulse-tws",
    name: "Pulse TWS Pro",
    tagline: "True wireless. True isolation. Zero compromise.",
    price: "$129",
    originalPrice: "$159",
    category: "listening",
    platform: "dropship",
    href: "#pulse-tws",
    badge: "BESTSELLER",
    features: [
      "Active noise cancellation + transparency",
      "IPX5 water and sweat resistance",
      "32-hour total battery with case",
      "Low-latency gaming mode",
      "Wireless charging case",
    ],
    accent: "magenta",
    description:
      "Daily drivers for producers who move between the studio, the street, and the session. Clear, controlled, and built to disappear.",
  },
  {
    id: "resonance-speaker",
    name: "Resonance Portable",
    tagline: "Reference tone in a compact, travel-ready form.",
    price: "$149",
    category: "listening",
    platform: "dropship",
    href: "#resonance-speaker",
    badge: "LIMITED",
    features: [
      "360° stereo with passive radiators",
      "24-hour playtime",
      "IP67 dust and water protection",
      "USB-C + aux input",
      "PartyLink multi-speaker pairing",
    ],
    accent: "gold",
    description:
      "A portable speaker that does not sound like a compromise. Clean midrange, controlled low end, and enough volume for rooms without distortion.",
  },
  {
    id: "forge-mic",
    name: "Forge USB Condenser",
    tagline: "Broadcast clarity. Zero interface required.",
    price: "$99",
    originalPrice: "$129",
    category: "recording",
    platform: "dropship",
    href: "#forge-mic",
    badge: "PRO",
    features: [
      "Cardioid condenser capsule",
      "24-bit / 96 kHz USB-C",
      "Zero-latency monitoring",
      "Mute, gain, and headphone volume controls",
      "Shock mount and pop filter included",
    ],
    accent: "emerald",
    description:
      "Plug in and record. Designed for vocals, podcasts, and content that needs to sound finished on the first take.",
  },
  {
    id: "horizon-open",
    name: "Horizon Open-Ear",
    tagline: "Stay aware. Stay immersed. Stay moving.",
    price: "$119",
    category: "listening",
    platform: "dropship",
    href: "#horizon-open",
    badge: "TRENDING",
    features: [
      "Open-ear / bone conduction design",
      "Situational awareness for outdoor use",
      "IP68 waterproof rating",
      "8-hour continuous playback",
      "Magnetic charging + dual mic ENC",
    ],
    accent: "violet",
    description:
      "For runs, sessions outside the studio, and any moment you need audio without sealing off the world.",
  },
  {
    id: "chromatic-stand",
    name: "Chromatic Leather Stand",
    tagline: "A place for the tools that matter.",
    price: "$79",
    category: "lifestyle",
    platform: "dropship",
    href: "#chromatic-stand",
    features: [
      "Full-grain leather + solid aluminum",
      "Holds over-ear headphones + cables",
      "Non-slip weighted base",
      "Hand-finished edges",
      "Fits most studio and consumer cans",
    ],
    accent: "gold",
    description:
      "Desk sculpture that also solves the daily mess. Premium materials, precise proportions, made to live next to your monitors.",
  },
  {
    id: "studio-deskpad",
    name: "Studio Isolation Desk Pad",
    tagline: "Surface control for serious work.",
    price: "$59",
    category: "lifestyle",
    platform: "dropship",
    href: "#studio-deskpad",
    features: [
      "Extended size for keyboard + mouse + controller",
      "Stitched edges, anti-fray construction",
      "Low-friction tracking surface",
      "Non-slip rubber base",
      "Cable management loops integrated",
    ],
    accent: "cyan",
    description:
      "A clean, stable work surface that keeps controllers, keyboards, and cables where they belong during long sessions.",
  },
];

export const platforms = [
  {
    name: "Shopify Store",
    description: "Full catalog + instant fulfillment",
    href: "https://czs0pi-se.myshopify.com",
  },
  {
    name: "NoDAW Labs",
    description: "Software tools and creator hub",
    href: "https://www.nodawlabs.com",
  },
  {
    name: "GitHub",
    description: "Open tools and experiments",
    href: "https://github.com/myaiplug",
  },
];
