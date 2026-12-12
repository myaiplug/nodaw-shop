export type Product = {
  id: string;
  name: string;
  tagline: string;
  price: string;
  originalPrice?: string;
  category: "listening" | "recording" | "lifestyle";
  platform: "amazon" | "official";
  href: string;
  badge?: string;
  features: string[];
  accent: "cyan" | "magenta" | "gold" | "emerald" | "violet";
  description: string;
};

export const products: Product[] = [
  {
    id: "soundcore-q20i",
    name: "soundcore Q20i Hybrid ANC",
    tagline: "Hybrid ANC, 40mm drivers, 40-hour battery. Real daily driver.",
    price: "$39.99",
    originalPrice: "$69.99",
    category: "listening",
    platform: "amazon",
    href: "https://www.amazon.com/dp/B0C3KWT5V6",
    badge: "BESTSELLER",
    features: [
      "Hybrid active noise cancelling",
      "40mm dynamic drivers + BassUp",
      "40 hours with ANC on",
      "Transparency mode + multipoint",
      "App EQ + Hi-Res via AUX",
    ],
    accent: "cyan",
    description:
      "One of the highest-volume ANC over-ears on Amazon. Strong isolation for the price, long battery, and real transparency mode for studio-adjacent work.",
  },
  {
    id: "soundcore-space-one",
    name: "soundcore Space One",
    tagline: "Adaptive ANC, LDAC option, foldable travel form.",
    price: "$67.99",
    originalPrice: "$99.99",
    category: "listening",
    platform: "official",
    href: "https://us.soundcore.com/products/a3035",
    badge: "VALUE",
    features: [
      "Adaptive active noise cancelling",
      "Up to 40+ hours playtime",
      "Foldable design",
      "Clear calls with multi-mic system",
      "App control and EQ",
    ],
    accent: "magenta",
    description:
      "Current mid-tier Soundcore flagship that consistently ranks in best-ANC-under-$100 lists. Real product, real inventory.",
  },
  {
    id: "shokz-openrun-pro-2",
    name: "Shokz OpenRun Pro 2",
    tagline: "Bone conduction + DualPitch bass. Stay aware.",
    price: "$179.95",
    category: "listening",
    platform: "amazon",
    href: "https://www.amazon.com/dp/B0D2HKCMBP",
    badge: "TRENDING",
    features: [
      "Bone conduction + air conduction bass",
      "Up to 12 hours battery",
      "IP55 sweat resistance",
      "Bluetooth 5.3 multipoint",
      "Open-ear situational awareness",
    ],
    accent: "violet",
    description:
      "Current Shokz flagship. Top-ranked bone-conduction model with real DualPitch drivers and high review volume.",
  },
  {
    id: "rode-nt-usb-mini",
    name: "RØDE NT-USB Mini",
    tagline: "Studio condenser. USB-C. Zero-latency monitoring.",
    price: "$99.00",
    category: "recording",
    platform: "amazon",
    href: "https://www.amazon.com/dp/B084P1CXFD",
    badge: "PRO",
    features: [
      "Cardioid condenser capsule",
      "USB-C plug-and-play",
      "Zero-latency headphone monitoring",
      "Built-in pop filter + magnetic desk stand",
      "APHEX processing via RØDE Connect",
    ],
    accent: "emerald",
    description:
      "Widely recommended USB condenser for podcasts, vocals, and content. Real RØDE product with strong retailer availability.",
  },
  {
    id: "audio-technica-at2020usb",
    name: "Audio-Technica AT2020USB+",
    tagline: "Studio-grade cardioid condenser with monitoring.",
    price: "$149.00",
    category: "recording",
    platform: "amazon",
    href: "https://www.amazon.com/dp/B00B5ZX9FM",
    badge: "STUDIO",
    features: [
      "Cardioid condenser element",
      "Zero-latency monitoring",
      "Mix control + headphone jack",
      "USB connectivity",
      "Long-standing studio standard",
    ],
    accent: "cyan",
    description:
      "Proven studio USB condenser still recommended in 2026 roundups for clean vocal and instrument capture.",
  },
  {
    id: "blue-yeti",
    name: "Logitech Blue Yeti",
    tagline: "Four patterns. Onboard controls. Creator standard.",
    price: "$104.99",
    originalPrice: "$139.99",
    category: "recording",
    platform: "amazon",
    href: "https://www.amazon.com/dp/B002VA464S",
    badge: "CLASSIC",
    features: [
      "Four selectable polar patterns",
      "Onboard gain, mute, headphone volume",
      "Blue VO!CE software support",
      "Desktop stand included",
      "USB plug-and-play",
    ],
    accent: "gold",
    description:
      "The most recognized USB mic for creators. Still a high-volume real product with massive installed base and current Amazon availability.",
  },
  {
    id: "soundcore-space-one-pro",
    name: "soundcore Space One Pro",
    tagline: "FlexiCurve design, adaptive ANC, 60-hour class battery.",
    price: "$129.99",
    originalPrice: "$199.99",
    category: "listening",
    platform: "amazon",
    href: "https://www.amazon.com/s?k=soundcore+space+one+pro",
    badge: "FLAGSHIP",
    features: [
      "Adaptive ANC + LDAC Hi-Res",
      "Up to 60 hours playtime",
      "6-mic call system",
      "5-min charge for 8 hours",
      "Foldable FlexiCurve form",
    ],
    accent: "gold",
    description:
      "Higher-tier Soundcore over-ear currently selling on Amazon and the official store. Real specs, real stock.",
  },
];

export const platforms = [
  {
    name: "Amazon",
    description: "Fast shipping + verified sellers",
    href: "https://www.amazon.com",
  },
  {
    name: "soundcore Official",
    description: "Anker audio direct",
    href: "https://us.soundcore.com",
  },
  {
    name: "NoDAW Labs",
    description: "Software tools and creator hub",
    href: "https://www.nodawlabs.com",
  },
];
