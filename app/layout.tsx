import type { Metadata, Viewport } from "next";
import { Gilda_Display, Pinyon_Script } from "next/font/google";
import "./globals.css";

const serif = Gilda_Display({ weight: "400", subsets: ["latin"], variable: "--font-serif", display: "swap" });
const script = Pinyon_Script({ weight: "400", subsets: ["latin"], variable: "--font-script", display: "swap" });

const site = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:4637";

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: "Mayura Ubud Retreat | Private Jungle Sanctuary in Ubud, Bali",
  description:
    "An ultra-private jungle sanctuary in Bali's spiritual heart. Deluxe and Suite rooms, yoga, spa, Balinese experiences and Sendang Restaurant in Mas, Ubud.",
  openGraph: {
    title: "Mayura Ubud Retreat",
    description: "Where nature and serenity become one. A private jungle sanctuary in Ubud, Bali.",
    images: [{ url: "/img/hero-1-1600.webp", width: 1600, height: 1016 }],
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#10251f", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${script.variable}`}>
      <body>{children}</body>
    </html>
  );
}
