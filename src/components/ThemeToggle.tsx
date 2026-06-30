"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@/lib/theme-context";

interface ThemeToggleProps {
  className?: string;
  style?: React.CSSProperties;
}

export default function ThemeToggle({ className = "", style }: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className={`relative flex items-center justify-between w-16 h-8 p-1 rounded-full cursor-pointer transition-all duration-300 ${
        isDark
          ? "bg-neutral-900/80 border border-white/10 shadow-[0_4px_16px_rgba(0,0,0,0.6)]"
          : "bg-white/80 border border-neutral-200 shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
      } backdrop-blur-xl outline-none hover:scale-105 ${className}`}
      style={style}
      aria-label="Toggle Theme"
      title="Toggle Theme"
    >
      {/* Sun Icon */}
      <div className="z-10 flex items-center justify-center w-6 h-6">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isDark ? "rgba(255,255,255,0.4)" : "#FBBF24"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-300"
        >
          <circle cx="12" cy="12" r="4" />
          <line x1="12" y1="2" x2="12" y2="6" />
          <line x1="12" y1="18" x2="12" y2="22" />
          <line x1="4.22" y1="4.22" x2="7.05" y2="7.05" />
          <line x1="16.95" y1="16.95" x2="19.78" y2="19.78" />
          <line x1="2" y1="12" x2="6" y2="12" />
          <line x1="18" y1="12" x2="22" y2="12" />
          <line x1="4.22" y1="19.78" x2="7.05" y2="16.95" />
          <line x1="16.95" y1="7.05" x2="19.78" y2="4.22" />
        </svg>
      </div>

      {/* Moon Icon */}
      <div className="z-10 flex items-center justify-center w-6 h-6">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke={isDark ? "#818CF8" : "rgba(0,0,0,0.3)"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-300"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </div>

      {/* Sliding Pill Indicator */}
      <div
        className={`absolute top-1/2 -translate-y-1/2 w-6 h-6 rounded-full transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isDark
            ? "translate-x-[32px] bg-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.6)]"
            : "translate-x-0 bg-white shadow-[0_2px_8px_rgba(0,0,0,0.15)]"
        }`}
      />
    </button>
  );
}
