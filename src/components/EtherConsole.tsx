"use client";

import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Sliders, Palette, Zap } from "lucide-react";
import { useTheme } from "@/lib/theme-context";

interface ConsoleProps {
  mouseForce: number;
  setMouseForce: (val: number) => void;
  cursorSize: number;
  setCursorSize: (val: number) => void;
  isViscous: boolean;
  setIsViscous: (val: boolean) => void;
  viscous: number;
  setViscous: (val: number) => void;
  autoDemo: boolean;
  setAutoDemo: (val: boolean) => void;
  autoSpeed: number;
  setAutoSpeed: (val: number) => void;
  colors: string[];
  setColors: (val: string[]) => void;
}

const PALETTES = [
  {
    name: "Nebula Ether",
    colors: ["#5227FF", "#FF9FFC", "#B497CF"],
    preview: ["bg-[#5227FF]", "bg-[#FF9FFC]", "bg-[#B497CF]"]
  },
  {
    name: "Gold Alchemist",
    colors: ["#FFD700", "#FF8C00", "#3E2723"],
    preview: ["bg-[#FFD700]", "bg-[#FF8C00]", "bg-[#3E2723]"]
  },
  {
    name: "Obsidian Neon",
    colors: ["#00F5FF", "#FF007F", "#3B0066"],
    preview: ["bg-[#00F5FF]", "bg-[#FF007F]", "bg-[#3B0066]"]
  },
  {
    name: "Forest Veil",
    colors: ["#00FF87", "#60EFFF", "#003A40"],
    preview: ["bg-[#00FF87]", "bg-[#60EFFF]", "bg-[#003A40]"]
  }
];

export default function EtherConsole({
  mouseForce,
  setMouseForce,
  cursorSize,
  setCursorSize,
  isViscous,
  setIsViscous,
  viscous,
  setViscous,
  autoDemo,
  setAutoDemo,
  autoSpeed,
  setAutoSpeed,
  colors,
  setColors
}: ConsoleProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const handleVal = (val: number | number[] | readonly number[], callback: (n: number) => void) => {
    if (Array.isArray(val)) {
      callback(val[0]);
    } else if (typeof val === 'number') {
      callback(val);
    }
  };

  return (
    <Card className={`backdrop-blur-xl shadow-2xl transition-all duration-300 ${isDark ? 'bg-black/60 border-neutral-800 text-neutral-100' : 'bg-white/80 border-[#E7EAF4] text-[#111827] shadow-[0_8px_30px_rgba(0,0,0,0.08)]'}`}>
      <CardHeader className={`border-b pb-4 ${isDark ? 'border-neutral-900' : 'border-[#E7EAF4]'}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Sliders className={`h-5 w-5 ${isDark ? 'text-indigo-400' : 'text-[#6D5EF9]'}`} />
            <CardTitle className="font-heading text-lg font-semibold tracking-wide uppercase">
              {isDark ? "Digital Studio Controls" : "Creative Studio"}
            </CardTitle>
          </div>
          <Badge variant="outline" className={isDark ? "border-indigo-500/30 text-indigo-300 bg-indigo-500/10" : "border-[#6D5EF9]/30 text-[#6D5EF9] bg-[#6D5EF9]/10"}>
            {isDark ? "Live Canvas" : "Interactive Canvas"}
          </Badge>
        </div>
        <CardDescription className={isDark ? 'text-neutral-400' : 'text-[#6B7280]'}>
          Shape the fluid canvas of your gallery in real time. Adjust the energy, brushstroke reach, and color palette.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6 pt-6">
        {/* Colors Palette Selection */}
        <div className="space-y-3">
          <div className={`flex items-center space-x-2 text-sm font-medium ${isDark ? 'text-neutral-300' : 'text-[#374151]'}`}>
            <Palette className={`h-4 w-4 ${isDark ? 'text-pink-400' : 'text-[#EC4899]'}`} />
            <span>Select Luminescent Palette</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {PALETTES.map((p) => {
              const isActive = JSON.stringify(p.colors) === JSON.stringify(colors);
              return (
                <button
                  key={p.name}
                  onClick={() => setColors(p.colors)}
                  className={`flex flex-col items-start p-2.5 rounded-lg border text-left transition-all duration-200 ${
                    isActive
                      ? isDark
                        ? "bg-indigo-950/40 border-indigo-500 shadow-md shadow-indigo-500/10"
                        : "bg-[#F5F1FF] border-[#6D5EF9] shadow-[0_4px_16px_rgba(109,94,249,0.15)] scale-[1.02]"
                      : isDark
                        ? "bg-neutral-900/40 border-neutral-800 hover:border-neutral-700 hover:bg-neutral-900/60"
                        : "bg-white border-[#E7EAF4] hover:border-[#A78BFA] hover:shadow-sm"
                  }`}
                >
                  <span className={`text-xs font-semibold mb-2 ${isDark ? 'text-neutral-200' : 'text-[#111827]'}`}>{p.name}</span>
                  <div className="flex -space-x-1.5">
                    {p.preview.map((cClass, i) => (
                      <div
                        key={i}
                        className={`h-4.5 w-4.5 rounded-full border border-black/40 ${cClass}`}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Force & Attraction */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className={`flex items-center space-x-2 font-medium ${isDark ? 'text-neutral-300' : 'text-[#374151]'}`}>
              <Zap className={`h-4 w-4 ${isDark ? 'text-yellow-400' : 'text-[#FBBF24]'}`} />
              <span>Brush Energy</span>
            </span>
            <span className={`text-xs ${isDark ? 'text-neutral-400' : 'text-[#6B7280]'}`}>{mouseForce} strength</span>
          </div>
          <Slider
            value={[mouseForce]}
            onValueChange={(val) => handleVal(val, setMouseForce)}
            min={5}
            max={100}
            step={1}
            className="[&_[role=slider]]:bg-indigo-400"
          />
        </div>

        {/* Brush Size */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span className={`font-medium ${isDark ? 'text-neutral-300' : 'text-[#374151]'}`}>Brushstroke Radius</span>
            <span className={`text-xs ${isDark ? 'text-neutral-400' : 'text-[#6B7280]'}`}>{cursorSize} px</span>
          </div>
          <Slider
            value={[cursorSize]}
            onValueChange={(val) => handleVal(val, setCursorSize)}
            min={30}
            max={250}
            step={5}
            className="[&_[role=slider]]:bg-pink-400"
          />
        </div>

        {/* Viscosity Toggle */}
        <div className={`flex items-center justify-between p-3 rounded-lg border ${isDark ? 'bg-neutral-950/30 border-neutral-900' : 'bg-white border-[#E7EAF4] shadow-sm'}`}>
          <div className="space-y-0.5">
            <Label htmlFor="viscous-mode" className={`text-sm font-semibold cursor-pointer ${isDark ? 'text-neutral-200' : 'text-[#111827]'}`}>
              {isDark ? "Viscous Texture" : "Smooth Texture"}
            </Label>
            <p className={`text-xs ${isDark ? 'text-neutral-500' : 'text-[#94A3B8]'}`}>Adds depth and resistance to your brushstrokes</p>
          </div>
          <Switch
            id="viscous-mode"
            checked={isViscous}
            onCheckedChange={setIsViscous}
            className="data-[state=checked]:bg-emerald-500"
          />
        </div>

        {isViscous && (
          <div className="space-y-4 transition-all duration-200">
            <div className="flex items-center justify-between text-sm">
              <span className={`font-medium ${isDark ? 'text-neutral-300' : 'text-[#374151]'}`}>Texture Density</span>
              <span className={`text-xs ${isDark ? 'text-neutral-400' : 'text-[#6B7280]'}`}>{viscous}%</span>
            </div>
            <Slider
              value={[viscous]}
              onValueChange={(val) => handleVal(val, setViscous)}
              min={10}
              max={100}
              step={5}
              className="[&_[role=slider]]:bg-emerald-400"
            />
          </div>
        )}

        {/* AutoDemo */}
        <div className={`flex items-center justify-between p-3 rounded-lg border ${isDark ? 'bg-neutral-950/30 border-neutral-900' : 'bg-white border-[#E7EAF4] shadow-sm'}`}>
          <div className="space-y-0.5">
            <Label htmlFor="auto-demo" className={`text-sm font-semibold cursor-pointer ${isDark ? 'text-neutral-200' : 'text-[#111827]'}`}>
              {isDark ? "Autonomous Drift" : "Dynamic Motion"}
            </Label>
            <p className={`text-xs ${isDark ? 'text-neutral-500' : 'text-[#94A3B8]'}`}>Fluid swirls autonomously when idle</p>
          </div>
          <Switch
            id="auto-demo"
            checked={autoDemo}
            onCheckedChange={setAutoDemo}
            className="data-[state=checked]:bg-indigo-500"
          />
        </div>

        {autoDemo && (
          <div className="space-y-4 transition-all duration-200">
            <div className="flex items-center justify-between text-sm">
              <span className={`font-medium flex items-center space-x-2 ${isDark ? 'text-neutral-300' : 'text-[#374151]'}`}>
                <Sparkles className={`h-4 w-4 ${isDark ? 'text-purple-400' : 'text-[#A78BFA]'}`} />
                <span>Drift Speed</span>
              </span>
              <span className={`text-xs ${isDark ? 'text-neutral-400' : 'text-[#6B7280]'}`}>{autoSpeed.toFixed(1)}x</span>
            </div>
            <Slider
              value={[autoSpeed]}
              onValueChange={(val) => handleVal(val, setAutoSpeed)}
              min={0.1}
              max={2.0}
              step={0.1}
              className="[&_[role=slider]]:bg-purple-400"
            />
          </div>
        )}
      </CardContent>
    </Card>
  );
}
