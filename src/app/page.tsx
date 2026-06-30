"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import GalleryIntro from "@/components/GalleryIntro";
import { Sparkles, ArrowDown, Compass, ShieldAlert, Menu, X, Palette } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { useTheme } from "@/lib/theme-context";

// Lazy-load ALL heavy components — prevents blocking initial paint
const LiquidEther = dynamic(() => import("@/components/ui/LiquidEther"), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-black" />,
});
const EtherConsole = dynamic(() => import("@/components/EtherConsole"), { ssr: false });
const CuratedCollections = dynamic(() => import("@/components/CuratedCollections"), { ssr: false });
const VirtualCurator = dynamic(() => import("@/components/VirtualCurator"), { ssr: false });
const ThreeDCardDemo = dynamic(() => import("@/components/3d-card-demo"), { ssr: false });
const GalleryStats = dynamic(() => import("@/components/GalleryStats"), { ssr: false });
const TechShowcase = dynamic(() => import("@/components/TechShowcase"), { ssr: false });
const Testimonials = dynamic(() => import("@/components/Testimonials"), { ssr: false });


/* ─── Scroll Reveal Hook (inline for page-level use) ─── */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.unobserve(el);
        }
      },
      { threshold, rootMargin: "0px 0px -60px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return { ref, visible };
}

function RevealSection({
  children,
  className = "",
  delay = 0,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  id?: string;
}) {
  const { ref, visible } = useReveal();
  return (
    <section
      id={id}
      ref={ref}
      className={`scroll-mt-28 transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </section>
  );
}

export default function Home() {
  /* ─── Physics state ─── */
  const [mouseForce, setMouseForce] = useState(25);
  const [cursorSize, setCursorSize] = useState(110);
  const [isViscous, setIsViscous] = useState(false); // OFF by default for performance
  const [viscous, setViscous] = useState(35);
  const [autoDemo, setAutoDemo] = useState(true);
  const [autoSpeed, setAutoSpeed] = useState(0.6);
  const [colors, setColors] = useState(["#5227FF", "#FF9FFC", "#B497CF"]);

  /* ─── Intro State ─── */
  const [showIntro, setShowIntro] = useState(true);

  /* ─── Theme Context ─── */
  const { theme } = useTheme();
  const isDark = theme === "dark";

  /* ─── Header scroll effect ─── */
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ─── Smooth scroll handler (prevents default hash jump) ─── */
  const scrollTo = useCallback((e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <>
      {showIntro && <GalleryIntro onEnter={() => setShowIntro(false)} />}
      <div className={`relative min-h-screen bg-black text-white overflow-x-hidden ${showIntro ? "hidden" : ""}`}>
        {/* ─── Fluid Background (pointer-events-none so it doesn't steal scroll) ─── */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40">
        {!showIntro && (
          <LiquidEther
            colors={colors}
            mouseForce={mouseForce}
            cursorSize={cursorSize}
            isViscous={isViscous}
            viscous={viscous}
            iterationsViscous={16}
            iterationsPoisson={16}
            resolution={0.35}
            isBounce={false}
            autoDemo={autoDemo}
            autoSpeed={autoSpeed}
            autoIntensity={2.2}
            takeoverDuration={0.25}
            autoResumeDelay={2000}
            autoRampDuration={0.6}
          />
        )}
      </div>

      {/* ─── Ambient Gradient Orbs (decorative) ─── */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full bg-indigo-600/8 blur-[120px] animate-glow-pulse" />
        <div className="absolute bottom-1/4 -right-32 w-[400px] h-[400px] rounded-full bg-pink-600/8 blur-[100px] animate-glow-pulse" style={{ animationDelay: "1.5s" }} />
        <div className="absolute top-2/3 left-1/3 w-[300px] h-[300px] rounded-full bg-violet-600/6 blur-[80px] animate-glow-pulse" style={{ animationDelay: "3s" }} />
      </div>

      {/* ─── Glassmorphic Header ─── */}
      <header
        className={`sticky top-0 z-50 w-full transition-all duration-500 ${
          scrolled
            ? "bg-black/70 backdrop-blur-2xl border-b border-white/5 shadow-2xl shadow-black/50"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="h-9 w-9 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20 animate-float" style={{ animationDuration: "4s" }}>
              <Palette className="h-5 w-5 text-white" />
            </div>
            <span className="font-display text-xl font-bold tracking-widest text-white uppercase">
              Artistic
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 text-sm font-semibold tracking-wider uppercase text-neutral-400">
            {[
              { label: "Collections", id: "collections" },
              { label: "Technique", id: "tech" },
              { label: "Digital Studio", id: "console" },
              { label: "Curator", id: "curator" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollTo(e, item.id)}
                className="relative hover:text-white transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-indigo-400 hover:after:w-full after:transition-all after:duration-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Status + Mobile Toggle */}
          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex items-center space-x-2">
              <span className="inline-flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest">
                Exhibition Open
              </span>
            </div>
            
            <ThemeToggle className="hidden md:flex" />

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-white/5 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/90 backdrop-blur-2xl border-t border-white/5 px-6 py-4 space-y-3">
            {[
              { label: "Collections", id: "collections" },
              { label: "Technique", id: "tech" },
              { label: "Digital Studio", id: "console" },
              { label: "Curator", id: "curator" },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => scrollTo(e, item.id)}
                className="block py-2 text-sm font-semibold tracking-wider uppercase text-neutral-300 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-2 mt-2 border-t border-white/5 flex justify-end">
              <ThemeToggle />
            </div>
          </div>
        )}
      </header>

      {/* ─── Main Content ─── */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 space-y-36 pb-32">

        {/* ━━━ Hero Section ━━━ */}
        <section className="min-h-[calc(100vh-80px)] flex flex-col lg:flex-row items-center justify-center gap-16 pt-12 lg:pt-0">
          <div className="flex-1 space-y-7 text-left animate-fade-in-up">
            {/* Tag */}
            <div className={`inline-flex items-center space-x-2 border px-4 py-1.5 rounded-full backdrop-blur-sm ${
              isDark ? 'bg-indigo-500/10 border-indigo-500/25' : 'bg-[#6D5EF9]/10 border-[#6D5EF9]/25'
            }`}>
              <Sparkles className={`h-4 w-4 ${isDark ? 'text-indigo-400' : 'text-[#6D5EF9]'}`} />
              <span className={`text-xs font-semibold uppercase tracking-widest ${isDark ? 'text-indigo-300' : 'text-[#6D5EF9]'}`}>
                {isDark ? "Experimental Digital Art" : "Creative Digital Gallery"}
              </span>
            </div>

            {/* Headline */}
            <h1 className={`font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tighter leading-[0.95] ${isDark ? 'text-white' : 'text-[#111827]'}`}>
              The Grand Digital
              <br />
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isDark ? 'from-indigo-400 via-purple-400 to-pink-500' : 'from-[#6D5EF9] via-[#A78BFA] to-[#EC4899]'}`}>
                Art Gallery
              </span>
            </h1>

            {/* Subtitle */}
            <p className={`text-lg lg:text-xl leading-relaxed max-w-xl ${isDark ? 'text-neutral-400' : 'text-[#6B7280]'}`}>
              {isDark 
                ? "Step into a premier exhibition where history's finest masterpieces are reimagined. Explore curated collections of timeless art from world-renowned painters, brought to life in an immersive digital experience."
                : "Welcome to a brighter creative workspace where ideas transform into beautiful digital art. Explore colors, textures, and creativity in an elegant environment designed for inspiration."}
            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href="#collections"
                onClick={(e) => scrollTo(e, "collections")}
                className="group flex items-center space-x-2.5 bg-white text-black px-7 py-4 rounded-full font-bold text-sm hover:bg-neutral-100 transition-all duration-300 hover:scale-[1.03] shadow-xl shadow-white/5"
              >
                <span>Enter Gallery</span>
                <ArrowDown className="h-4 w-4 group-hover:translate-y-0.5 transition-transform" />
              </a>
              <a
                href="#console"
                onClick={(e) => scrollTo(e, "console")}
                className="flex items-center space-x-2 bg-white/5 border border-white/10 text-neutral-300 px-7 py-4 rounded-full font-bold text-sm hover:border-white/20 hover:text-white hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
              >
                <span>Enter Studio</span>
              </a>
            </div>

            {/* Micro-stats under CTA */}
            <div className="flex space-x-8 pt-4 text-xs uppercase tracking-widest text-neutral-500 font-semibold">
              <span>Curated Canvas</span>
              <span className="text-neutral-700">•</span>
              <span>Interactive Paint</span>
              <span className="text-neutral-700">•</span>
              <span>Fluid Medium</span>
            </div>
          </div>

          {/* Right: 3D Card Demo */}
          <div className="flex-1 flex justify-center items-center animate-fade-in-right" style={{ animationDelay: "0.3s" }}>
            <div className="relative">
              {/* Decorative orbit ring */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className={`w-[360px] h-[360px] rounded-full border animate-spin-slow ${isDark ? 'border-indigo-500/10' : 'border-[#6D5EF9]/20'}`} />
              </div>
              <div className={`absolute -inset-6 rounded-3xl blur-3xl animate-glow-pulse ${isDark ? 'bg-gradient-to-r from-indigo-500/20 to-pink-500/20' : 'bg-gradient-to-r from-[#6D5EF9]/30 to-[#22D3EE]/30'}`} />
              {/* Light Theme Specific Decorations */}
              {!isDark && (
                <>
                  <div className="absolute -top-12 -right-12 w-24 h-24 bg-[#EC4899]/20 rounded-full blur-xl animate-float" />
                  <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-[#FBBF24]/20 rounded-full blur-2xl animate-float" style={{ animationDelay: "2s" }} />
                </>
              )}
              <ThreeDCardDemo />
            </div>
          </div>
        </section>

        {/* ━━━ Stats Bar ━━━ */}
        <RevealSection>
          <GalleryStats />
        </RevealSection>

        {/* ━━━ Curated Collections ━━━ */}
        <RevealSection id="collections">
          <CuratedCollections />
        </RevealSection>

        {/* ━━━ Technology Showcase ━━━ */}
        <RevealSection id="tech">
          <TechShowcase />
        </RevealSection>

        {/* ━━━ Sculpting Deck ━━━ */}
        <RevealSection id="console">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
            <div className="lg:col-span-1 space-y-6 lg:sticky lg:top-28">
              <div className="inline-flex items-center space-x-2 bg-purple-500/10 border border-purple-500/25 px-4 py-1.5 rounded-full">
                <Palette className="h-4 w-4 text-purple-400" />
                <span className="text-xs font-semibold uppercase tracking-widest text-purple-300">
                  {isDark ? "Experimental Digital Art" : "Creative Digital Gallery"}
                </span>
              </div>
              <h2 className={`font-display text-3xl md:text-5xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#111827]'}`}>
                The Art<br />of Artistic
              </h2>
              <p className={`leading-relaxed ${isDark ? 'text-neutral-400' : 'text-[#6B7280]'}`}>
                {isDark
                  ? "Step into the digital studio. Manipulate the fluid canvas around you by tweaking its texture, flow, and color palette. You are the artist of this moment."
                  : "Welcome to a brighter creative workspace where ideas transform into beautiful digital art. Explore colors, textures, and creativity in an elegant environment designed for inspiration."}
              </p>
              <div className={`p-4 rounded-xl border space-y-2 ${isDark ? 'bg-neutral-950/40 border-neutral-800/50' : 'bg-white/60 border-[#E7EAF4] shadow-sm'}`}>
                <div className="flex items-center space-x-2 text-amber-400 font-semibold text-sm">
                  <ShieldAlert className="h-4 w-4" />
                  <span>{isDark ? "Artistic Flow" : "Creative Inspiration"}</span>
                </div>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-neutral-500' : 'text-[#94A3B8]'}`}>
                  Enhancing the texture of the medium requires more rendering power. Disable viscous strokes if your digital canvas stutters.
                </p>
              </div>
            </div>

            <div className="lg:col-span-2 relative">
              <div className="absolute -inset-4 bg-indigo-500/10 rounded-3xl blur-3xl opacity-10 animate-glow-pulse" />
              <EtherConsole
                mouseForce={mouseForce}
                setMouseForce={setMouseForce}
                cursorSize={cursorSize}
                setCursorSize={setCursorSize}
                isViscous={isViscous}
                setIsViscous={setIsViscous}
                viscous={viscous}
                setViscous={setViscous}
                autoDemo={autoDemo}
                setAutoDemo={setAutoDemo}
                autoSpeed={autoSpeed}
                setAutoSpeed={setAutoSpeed}
                colors={colors}
                setColors={setColors}
              />
            </div>
          </div>
        </RevealSection>

        {/* ━━━ Testimonials ━━━ */}
        <RevealSection>
          <Testimonials />
        </RevealSection>

        {/* ━━━ AI Curator ━━━ */}
        <RevealSection id="curator">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
            <div className="lg:col-span-2">
              <VirtualCurator />
            </div>

            <div className="lg:col-span-1 space-y-6">
              <div className="inline-flex items-center space-x-2 bg-pink-500/10 border border-pink-500/25 px-4 py-1.5 rounded-full">
                <Sparkles className="h-4 w-4 text-pink-400" />
                <span className="text-xs font-semibold uppercase tracking-widest text-pink-300">
                  Gallery Guide
                </span>
              </div>
              <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
                Curatorial<br />Assistant
              </h2>
              <p className="text-neutral-400 leading-relaxed">
                Want to know more about the classic pieces, the digital medium, or our vision?
                Chat with our AI curator to explore the gallery's story.
              </p>
              <div className="flex flex-wrap gap-3 text-xs font-semibold uppercase tracking-wider text-neutral-500">
                <span className="px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800">Available 24/7</span>
                <span className="px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800">Artistic Insight</span>
                <span className="px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800">Instant Reply</span>
              </div>
            </div>
          </div>
        </RevealSection>

        {/* ━━━ CTA Banner ━━━ */}
        <RevealSection>
          <div className={`relative overflow-hidden rounded-3xl border transition-all duration-300 ${isDark ? 'border-neutral-800/50' : 'border-white shadow-[0_8px_32px_rgba(109,94,249,0.12)]'}`}>
            {isDark ? (
              <>
                <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/80 via-purple-950/60 to-black" />
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-pink-500/5 to-transparent" />
              </>
            ) : (
              <>
                {/* Clean, Bright Premium Glassmorphism for Light Theme */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#FFFFFF] via-[#F5F1FF] to-[#FFFFFF] backdrop-blur-3xl" />
                <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#A78BFA]/10 to-transparent" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#6D5EF9]/10 rounded-full blur-[80px]" />
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#EC4899]/10 rounded-full blur-[80px]" />
              </>
            )}

            <div className="relative px-8 py-16 md:px-16 md:py-20 text-center space-y-6">
              <h2 className={`font-display text-3xl md:text-5xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-[#111827]'}`}>
                Become a Contributor
              </h2>
              <p className={`max-w-lg mx-auto leading-relaxed ${isDark ? 'text-neutral-400' : 'text-[#6B7280]'}`}>
                Submit your experimental digital art for exhibition in Artistic's next curated collection. We are always looking for new artistic voices.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <button className={`px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 hover:scale-[1.03] ${isDark ? 'bg-white text-black hover:bg-neutral-100 shadow-xl shadow-white/10' : 'bg-[#6D5EF9] text-white hover:bg-[#5B4EE0] shadow-xl shadow-[#6D5EF9]/30 hover:shadow-[0_8px_24px_rgba(109,94,249,0.4)]'}`}>
                  Submit Artwork
                </button>
                <button className={`px-8 py-4 rounded-full font-bold text-sm transition-all duration-300 backdrop-blur-sm ${isDark ? 'bg-white/5 border border-white/10 text-neutral-300 hover:border-white/20 hover:text-white' : 'bg-white/60 border border-white text-[#374151] hover:bg-white hover:shadow-[0_4px_16px_rgba(0,0,0,0.05)]'}`}>
                  Join as Artist
                </button>
              </div>
            </div>
          </div>
        </RevealSection>

      </main>

      {/* ─── Footer ─── */}
      <footer className="relative z-10 border-t border-neutral-800/50 bg-neutral-950/80 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-2.5">
                <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center">
                  <Palette className="h-4 w-4 text-white" />
                </div>
                <span className="font-display text-lg font-bold tracking-widest text-white uppercase">
                  Artistic
                </span>
              </div>
              <p className="text-neutral-500 text-sm leading-relaxed max-w-sm">
                An experimental digital gallery where classic artistry and modern generative mediums converge.
              </p>
            </div>

            {/* Links */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400">Gallery</h4>
              <div className="flex flex-col space-y-2 text-sm text-neutral-500">
                <a href="#collections" className="hover:text-white transition-colors">Collections</a>
                <a href="#tech" className="hover:text-white transition-colors">Technique</a>
                <a href="#console" className="hover:text-white transition-colors">Digital Studio</a>
                <a href="#curator" className="hover:text-white transition-colors">AI Curator</a>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-400">Connect</h4>
              <div className="flex flex-col space-y-2 text-sm text-neutral-500">
                <a href="#" className="hover:text-white transition-colors">Exhibitions</a>
                <a href="#" className="hover:text-white transition-colors">Instagram</a>
                <a href="#" className="hover:text-white transition-colors">Discord</a>
                <a href="#" className="hover:text-white transition-colors">Contact</a>
              </div>
            </div>
          </div>

          <div className="border-t border-neutral-800/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-neutral-600">
            <p>© 2026 Artistic Lab. All Rights Reserved.</p>
            <div className="flex space-x-6">
              <a href="#" className="hover:text-neutral-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-neutral-400 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
    </>
  );
}
