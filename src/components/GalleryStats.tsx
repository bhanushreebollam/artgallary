"use client";

import React from "react";
import dynamic from "next/dynamic";
import { useTheme } from "@/lib/theme-context";

const DomeGallery = dynamic(() => import("./ui/DomeGallery"), { ssr: false });

// Art images to populate the dome
const ART_IMAGES = [
  { src: "/art/img1.jpg", alt: "Mona Lisa" },
  { src: "/art/img2.jpg", alt: "Girl with a Pearl Earring" },
  { src: "/art/img3.jpg", alt: "The Milkmaid" },
  { src: "/art/img4.jpg", alt: "The Bullfight" },
  { src: "/art/img5.jpg", alt: "The Starry Night" },
  { src: "/art/img6_opt.jpg", alt: "Still Life" },
  { src: "/art/parasol_opt.jpg", alt: "Woman with a Parasol" },
];

export default function GalleryStats() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={`relative overflow-hidden rounded-3xl border transition-all duration-300 ${
      isDark
        ? 'border-neutral-800/50 bg-neutral-950/60'
        : 'border-white/60 bg-white/60 shadow-[0_8px_32px_rgba(109,94,249,0.08)]'
    }`}>
      {/* Section label */}
      <div className="absolute top-6 left-8 z-10 flex items-center space-x-2">
        <div className={`h-1.5 w-1.5 rounded-full ${isDark ? 'bg-indigo-400' : 'bg-indigo-600'}`} />
        <span className={`text-xs font-bold uppercase tracking-widest ${isDark ? 'text-indigo-400' : 'text-indigo-600'}`}>
          Gallery Archive
        </span>
      </div>

      {/* Hint label */}
      <div className={`absolute bottom-6 left-0 right-0 z-10 text-center text-[11px] font-semibold uppercase tracking-widest ${isDark ? 'text-neutral-600' : 'text-neutral-400'}`}>
        Drag to explore · Click to enlarge
      </div>

      {/* DomeGallery */}
      <div className="w-full h-[520px]">
        <DomeGallery
          images={ART_IMAGES}
          minRadius={950}
          maxVerticalRotationDeg={16}
          dragDampening={3.4}
          grayscale={false}
          overlayBlurColor={isDark ? '#0a0a0f' : '#f5f3ff'}
        />
      </div>
    </div>
  );
}
