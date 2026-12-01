import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NoDAW Labs Shop | Local AI Audio Tools · One-Time Ownership",
  description:
    "Premium local AI stem separation, CoProducer, and studio tools. Built for producers who own their process. No subscriptions. Lifetime access. Louisville, KY.",
  keywords: [
    "stem splitter",
    "local AI audio",
    "NoDAW",
    "Liminal",
    "CoProducer",
    "music production tools",
    "one-time purchase plugins",
  ],
  openGraph: {
    title: "NoDAW Labs Shop",
    description: "Local. Private. Permanent. Audio tools for producers who refuse the cloud tax.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-void text-white`}
      >
        {children}
      </body>
    </html>
  );
}
