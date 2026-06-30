import type { Metadata } from "next";
import { Outfit, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/lib/theme-context";

const outfit = Outfit({
  variable: "--font-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aetheria Gallery — Interactive Digital Fluid Art Gallery",
  description: "A luxury digital gallery showcasing immersive WebGL fluid simulations, interactive procedural sculptures, and contemporary generative artwork.",
  keywords: ["Digital Art", "Fluid Simulation", "WebGL", "Interactive Art", "Three.js", "Generative Art"],
  authors: [{ name: "Aetheria Lab" }],
  openGraph: {
    title: "Aetheria Gallery — Interactive Digital Fluid Art Gallery",
    description: "Immersive WebGL fluid simulations and interactive procedural sculptures.",
    type: "website"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-black text-white flex flex-col font-sans selection:bg-indigo-500/30 selection:text-indigo-200">
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
