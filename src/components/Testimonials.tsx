"use client";

import React from "react";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "Art is never finished, only abandoned.",
    author: "Leonardo da Vinci",
    role: "Renaissance Polymath",
    avatar: "LdV",
  },
  {
    quote: "I dream my painting and I paint my dream.",
    author: "Vincent van Gogh",
    role: "Post-Impressionist Painter",
    avatar: "VvG",
  },
  {
    quote: "Art washes away from the soul the dust of everyday life.",
    author: "Pablo Picasso",
    role: "Cubist Pioneer",
    avatar: "PP",
  },
];

export default function Testimonials() {
  return (
    <div className="space-y-10">
      <div className="text-center space-y-4">
        <span className="inline-flex items-center space-x-2 bg-amber-500/10 border border-amber-500/25 px-4 py-1.5 rounded-full">
          <Quote className="h-4 w-4 text-amber-400" />
          <span className="text-xs font-semibold uppercase tracking-widest text-amber-300">
            Voices
          </span>
        </span>
        <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
          Echoes of the Masters
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TESTIMONIALS.map((t) => (
          <div
            key={t.author}
            className="relative bg-neutral-950/60 border border-neutral-800/50 rounded-2xl p-6 backdrop-blur-sm hover:border-neutral-700/50 transition-all duration-300 flex flex-col justify-between"
          >
            {/* Decorative quote icon */}
            <Quote className="absolute top-5 right-5 h-8 w-8 text-neutral-800/40" />

            <div className="space-y-4 pt-4">
              <p className="text-neutral-300 text-sm leading-relaxed italic relative z-10">
                &ldquo;{t.quote}&rdquo;
              </p>
            </div>

            <div className="flex items-center space-x-3 mt-6 pt-4 border-t border-neutral-800/50">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-xs font-bold text-white shadow-lg">
                {t.avatar}
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{t.author}</p>
                <p className="text-xs text-neutral-500">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
