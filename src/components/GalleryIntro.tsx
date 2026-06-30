"use client";

import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { ArrowRight } from "lucide-react";
import { useTheme } from "@/lib/theme-context";
import ThemeToggle from "./ThemeToggle";

// Dynamically import CircularGallery with ssr: false
const CircularGallery = dynamic(() => import("./ui/CircularGallery"), { ssr: false });

const GALLERY_ITEMS = [
  { image: "/art/img1.jpg", text: "Mona Lisa" },
  { image: "/art/img2.jpg", text: "Girl with a Pearl Earring" },
  { image: "/art/img3.jpg", text: "The Milkmaid" },
  { image: "/art/img4.jpg", text: "The Bullfight" },
  { image: "/art/img5.jpg", text: "The Starry Night" },
  { image: "/art/img6_opt.jpg", text: "Still Life" },
];

export default function GalleryIntro({ onEnter }: { onEnter: () => void }) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const [fading, setFading] = useState(false);

  const handleEnter = () => {
    setFading(true);
    setTimeout(onEnter, 800); // Wait for fade-out transition to complete
  };

  // Lock body scroll while intro is visible
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[100] ${isDark ? 'bg-black' : 'bg-white'} flex flex-col items-center justify-center transition-opacity duration-800 ${
        fading ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Background Gradient */}
      {isDark ? (
        <div className="absolute inset-0 bg-gradient-to-b from-indigo-950/20 via-black to-black pointer-events-none" />
      ) : (
        <div className="absolute inset-0 bg-white pointer-events-none" />
      )}

      {/* Hero Theme Toggle */}
      <div className="absolute top-8 right-8 z-[110]">
        <ThemeToggle />
      </div>

      {/* Intro Heading */}
      <div className="absolute top-12 left-0 right-0 text-center z-10 animate-fade-in-up">
        <h1 className={`font-display text-3xl md:text-5xl font-bold tracking-widest uppercase mb-2 ${isDark ? 'text-white' : 'text-neutral-900'}`}>
          The Grand Exhibition
        </h1>
        <p className={`tracking-widest text-sm uppercase ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
          An immersive digital art experience
        </p>
      </div>

      {/* The Circular Gallery */}
      <div className="relative w-full h-[60vh] md:h-[70vh] flex-grow mt-24 mb-24 cursor-grab active:cursor-grabbing">
        <CircularGallery
          items={GALLERY_ITEMS}
          bend={3}
          textColor={isDark ? "#ffffff" : "#000000"}
          borderRadius={0.05}
          fontUrl=""
          scrollSpeed={3}
          scrollEase={0.03}
        />
      </div>

      {/* Enter Gallery Button */}
      <div className="absolute bottom-12 left-0 right-0 flex justify-center z-10 animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
        <button
          onClick={handleEnter}
          className="group flex items-center space-x-3 bg-white text-black px-8 py-4 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-neutral-200 transition-all duration-300 hover:scale-[1.03] shadow-2xl shadow-white/10"
        >
          <span>Enter Gallery</span>
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
}
