"use client";

import React from "react";
import { Palette } from "lucide-react";

const ARTISTS = [
  {
    image: "/art/leonardo_opt.jpg",
    title: "Leonardo da Vinci",
    description: "The quintessential Renaissance man whose masterpieces combined art with scientific precision.",
    gradient: "from-indigo-500 to-violet-600",
  },
  {
    image: "/art/vangogh_opt.jpg",
    title: "Vincent van Gogh",
    description: "A post-impressionist pioneer known for his emotive use of color and dramatic, impulsive brushwork.",
    gradient: "from-emerald-400 to-teal-500",
  },
  {
    image: "/art/vermeer_opt.jpg",
    title: "Johannes Vermeer",
    description: "A master of light and shadow, Vermeer's works capture intimate, luminous moments of domestic life.",
    gradient: "from-pink-500 to-rose-500",
  },
  {
    image: "/art/monet_opt.jpg",
    title: "Claude Monet",
    description: "The founder of Impressionism, capturing the transient effects of light and atmosphere in nature.",
    gradient: "from-amber-400 to-orange-500",
  }
];

export default function TechShowcase() {
  return (
    <div className="space-y-10">
      <div className="text-center space-y-4">
        <span className="inline-flex items-center space-x-2 bg-cyan-500/10 border border-cyan-500/25 px-4 py-1.5 rounded-full">
          <Palette className="h-4 w-4 text-cyan-400" />
          <span className="text-xs font-semibold uppercase tracking-widest text-cyan-300">
            The Masters
          </span>
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
          Architects of the Canvas
        </h2>
        <p className="text-neutral-400 max-w-2xl mx-auto leading-relaxed">
          Explore the visionaries whose profound connection to color, emotion, and humanity forever changed the way we perceive the world.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {ARTISTS.map((artist) => (
          <div
            key={artist.title}
            className="group relative bg-neutral-950/60 border border-neutral-800/50 rounded-2xl p-6 hover:border-neutral-700/60 transition-all duration-300 backdrop-blur-sm flex flex-col items-center text-center"
          >
            {/* Hover glow */}
            <div className={`absolute -inset-px bg-gradient-to-r ${artist.gradient} rounded-2xl opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500`} />

            <div className="relative space-y-4 w-full flex flex-col items-center">
              <div className={`h-24 w-24 rounded-full p-1 bg-gradient-to-br ${artist.gradient} shadow-lg mb-2`}>
                <img 
                  src={artist.image} 
                  alt={artist.title}
                  className="w-full h-full object-cover rounded-full border-2 border-neutral-900" 
                />
              </div>

              <h3 className="text-lg font-bold text-white tracking-tight">
                {artist.title}
              </h3>

              <p className="text-sm text-neutral-400 leading-relaxed">
                {artist.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
