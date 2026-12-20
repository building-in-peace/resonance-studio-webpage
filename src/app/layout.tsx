import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0B0F17",
  colorScheme: "dark",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://resonance.albely.space"),
  title: "Resonance Studio — Original Sound & Composition",
  description:
    "Resonance Studio is an independent music studio composing original ambient, downtempo, soft psytrance, felt piano, and organic electronic music for moving visuals, games, and quiet rooms.",
  alternates: {
    canonical: "https://resonance.albely.space/",
  },
  openGraph: {
    title: "Resonance Studio",
    description:
      "Warm, immersive sound for moving visuals, games, and quiet rooms.",
    url: "https://resonance.albely.space/",
    siteName: "Resonance Studio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Resonance Studio",
    description:
      "Warm, immersive sound for moving visuals, games, and quiet rooms.",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
