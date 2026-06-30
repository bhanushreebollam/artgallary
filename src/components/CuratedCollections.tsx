"use client";

import React, { useState } from "react";
import { CardContainer, CardBody, CardItem } from "@/components/ui/3d-card";
import TiltedCard from "@/components/ui/TiltedCard";
import { Eye, Heart, Share2, Compass, ShieldAlert, X, ArrowRight } from "lucide-react";
import { useTheme } from "@/lib/theme-context";

interface Artwork {
  id: string;
  title: string;
  medium: string;
  description: string;
  image: string;
  artist: string;
  year: string;
  likes: number;
  detailedDescription: string;
}

const ARTWORKS: Artwork[] = [
  {
    id: "art-1",
    title: "Mona Lisa",
    medium: "Oil on poplar panel",
    description: "Famous for its mysterious smile and lifelike expression.",
    image: "/art/img1.jpg",
    artist: "Leonardo da Vinci",
    year: "1503",
    likes: 3420,
    detailedDescription: "The Mona Lisa is a half-length portrait painting by Italian artist Leonardo da Vinci. Considered an archetypal masterpiece of the Italian Renaissance, it has been described as the best known, the most visited, the most written about, the most sung about, and the most parodied work of art in the world. The painting's novel qualities include the subject's enigmatic expression, the monumentality of the composition, the subtle modeling of forms, and the atmospheric illusionism. It is arguably the most famous example of the sfumato technique. The painting was famously stolen from the Louvre in 1911, which skyrocketed its global fame."
  },
  {
    id: "art-2",
    title: "Girl with a Pearl Earring",
    medium: "Oil on canvas",
    description: "Renowned for the girl's captivating gaze and iconic pearl earring.",
    image: "/art/img2.jpg",
    artist: "Johannes Vermeer",
    year: "1665",
    likes: 2190,
    detailedDescription: "Girl with a Pearl Earring is a tronie—a Dutch 17th-century description of a 'head' that was not intended to be a portrait. It depicts a European girl wearing an exotic dress, an oriental turban, and what was thought to be a very large pearl as an earring. Vermeer masterfully utilized expensive ultramarine pigment for the turban, creating a striking contrast against the dark background. The masterful capture of light across her face and the reflective surface of the pearl demonstrate Vermeer's unparalleled skill. Often referred to as the 'Mona Lisa of the North', its timeless gaze continues to captivate audiences."
  },
  {
    id: "art-3",
    title: "The Milkmaid",
    medium: "Oil on canvas",
    description: "Shows a maid pouring milk with remarkable realism and light.",
    image: "/art/img3.jpg",
    artist: "Johannes Vermeer",
    year: "1658",
    likes: 4280,
    detailedDescription: "The Milkmaid, sometimes called The Kitchen Maid, is a brilliant example of domestic realism. It portrays a sturdy dairymaid intently pouring milk into a squat earthenware jug. Vermeer creates an illusion of tactile reality through his masterful handling of light, which softly illuminates the textured walls and the richly colored garments of the maid. He employs a subtle pointillé technique—tiny dots of paint—to capture the sparkling light on the crusty bread. The vibrant contrast of the primary colors, particularly the bold yellow and striking ultramarine blue, elevates an ordinary daily chore into a moment of quiet dignity."
  },
  {
    id: "art-4",
    title: "The Bullfight",
    medium: "Oil on canvas",
    description: "Captures the drama and intensity of a traditional Spanish bullfight.",
    image: "/art/img4.jpg",
    artist: "Francisco Goya",
    year: "1815",
    likes: 3105,
    detailedDescription: "A Bullfight in a Divided Ring vividly captures the raw, chaotic energy of the Spanish spectacle. Created later in Goya's career, it reflects his deep fascination with both the cultural tradition and the brutal reality of the event. The painting features dynamic, rapid brushstrokes that blur the lines between the crowd and the action, focusing the viewer's attention on the life-and-death struggle in the arena. Goya's use of stark contrasts in lighting accentuates the drama, creating a palpable sense of tension and motion. It stands not just as a sporting depiction, but as a visceral reflection on human nature and mortality."
  },
  {
    id: "art-5",
    title: "The Starry Night",
    medium: "Oil on canvas",
    description: "Depicts a vibrant, swirling night sky over a quiet village.",
    image: "/art/img5.jpg",
    artist: "Vincent van Gogh",
    year: "1889",
    likes: 5120,
    detailedDescription: "Painted in June 1889, The Starry Night describes the view from the east-facing window of Van Gogh's asylum room at Saint-Rémy-de-Provence, just before sunrise. The piece is characterized by its expressive, swirling brushstrokes and intense, contrasting colors. The deeply emotional sky is juxtaposed against a quiet, idealized village below, anchored by a towering cypress tree. Though it is one of Van Gogh's most iconic works, he considered it a failure at the time of its creation. Today, it stands as a pinnacle of post-impressionist expressionism."
  },
  {
    id: "art-6",
    title: "Still Life with Apples and Grapes",
    medium: "Oil on canvas",
    description: "Features a colorful arrangement of fruits in Monet's Impressionist style.",
    image: "/art/img6_opt.jpg",
    artist: "Claude Monet",
    year: "1880",
    likes: 2890,
    detailedDescription: "Still Life with Apples and Grapes is a stunning example of Claude Monet's ability to infuse everyday objects with extraordinary light and color. Unlike traditional, highly staged still lifes, Monet's composition feels casual and immediate, as if the fruits were just set down on the table. The vibrant reds and greens of the apples play off the deep, rich purples of the grapes, creating a dynamic visual rhythm. His loose, broken brushstrokes capture the reflection of light on the skin of the fruit and the soft folds of the tablecloth. This work demonstrates how the Impressionist focus on light and atmosphere could be successfully applied indoors just as well as in a landscape."
  },
  {
    id: "art-7",
    title: "The Kiss",
    medium: "Oil and gold leaf on canvas",
    description: "A shimmering, highly decorative portrayal of lovers wrapped in a golden embrace.",
    image: "/art/img7.jpg",
    artist: "Gustav Klimt",
    year: "1908",
    likes: 6240,
    detailedDescription: "The Kiss is the final and most famous painting in Gustav Klimt's 'Golden Period'. It depicts a couple locked in an intimate embrace, their bodies entwined and hidden beneath heavily patterned, golden robes. The man wears rectangular, geometric patterns in black, white, and gray, while the woman is adorned with soft, colorful floral motifs, symbolizing the union of masculine and feminine energies. The couple is situated on a patch of flowery meadow, contrasting sharply with the flat, luminous gold background. The heavy use of gold leaf, inspired by Byzantine mosaics, gives the painting a sacred, otherworldly aura, elevating a simple moment of romantic love into something eternal and divine."
  },
  {
    id: "art-8",
    title: "The Scream",
    medium: "Tempera and pastel on cardboard",
    description: "An iconic expressionist piece capturing profound existential dread.",
    image: "/art/img8.jpg",
    artist: "Edvard Munch",
    year: "1893",
    likes: 4980,
    detailedDescription: "The Scream is widely interpreted as representing the universal anxiety of modern humanity. Edvard Munch recalled the inspiration for the piece during a sunset walk, where he felt a 'great, infinite scream pass through nature'. The sky is rendered in violent, blood-red streaks, a shocking departure from naturalism that reflects the artist's internal turmoil. The agonizing figure on the bridge, with hands clasped to its face, is stripped of individual identity, becoming a pure embodiment of psychological terror. The sweeping, swirling lines of the landscape pull the viewer into an overwhelming vortex of emotion, establishing this work as a cornerstone of Expressionism."
  },
  {
    id: "art-9",
    title: "Wanderer above the Sea of Fog",
    medium: "Oil on canvas",
    description: "A defining masterpiece of Romanticism showing a man looking out over a misty landscape.",
    image: "/art/img9.jpg",
    artist: "Caspar David Friedrich",
    year: "1818",
    likes: 3750,
    detailedDescription: "Wanderer above the Sea of Fog is a quintessential work of German Romanticism. It portrays a solitary figure standing on a rocky precipice, gazing out over a vast, turbulent landscape obscured by thick sea of fog. Because the figure is turned away from the viewer—a technique known as Rückenfigur—we are invited to look through his eyes and project our own emotions onto the awe-inspiring scenery. The painting masterfully balances the terrifying power of the sublime with a sense of deep, contemplative stillness. Friedrich’s precise rendering of the craggy rocks contrasts with the ethereal, shifting mist, symbolizing the human spirit confronting the infinite mysteries of nature."
  }
];

export default function CuratedCollections() {
  const [likesState, setLikesState] = useState<Record<string, number>>(
    ARTWORKS.reduce((acc, art) => ({ ...acc, [art.id]: art.likes }), {})
  );
  const [liked, setLiked] = useState<Record<string, boolean>>({});
  const [selectedArt, setSelectedArt] = useState<Artwork | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const loadMore = () => {
    setVisibleCount(prev => Math.min(prev + 3, ARTWORKS.length));
  };

  const handleLike = (id: string) => {
    if (liked[id]) {
      setLikesState(prev => ({ ...prev, [id]: prev[id] - 1 }));
      setLiked(prev => ({ ...prev, [id]: false }));
    } else {
      setLikesState(prev => ({ ...prev, [id]: prev[id] + 1 }));
      setLiked(prev => ({ ...prev, [id]: true }));
    }
  };

  return (
    <>
      <div className="space-y-12 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center space-x-2 text-indigo-400 mb-2">
              <Compass className="h-5 w-5 animate-spin-slow" />
              <span className="text-sm font-semibold uppercase tracking-widest">Gallery Exhibition</span>
            </div>
            <h2 className="font-display text-3xl md:text-5xl font-bold tracking-tight text-white">
              Artistic Masterpieces
            </h2>
            <p className="text-neutral-400 max-w-xl mt-3">
              Interact with the timeless works of history's greatest artists. Hover to tilt the perspective; watch the shadows and highlights adjust dynamically. Click an image to view it in full size.
            </p>
          </div>
          <div className="flex space-x-2">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-neutral-900 border border-neutral-800 text-neutral-300">
              Total Pieces: {ARTWORKS.length}
            </span>
            <span className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
              Curated Masterpieces
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ARTWORKS.slice(0, visibleCount).map((art) => (
            <CardContainer key={art.id} containerClassName="py-0 flex items-center justify-center w-full">
              <CardBody className="bg-neutral-950 border border-neutral-900 w-full h-auto rounded-2xl p-6 relative group/card hover:border-indigo-500/40 transition-all duration-300 shadow-2xl">
                {/* Header / Artist Info */}
                <div className="flex justify-between items-start">
                  <CardItem translateZ="30" className="space-y-0.5">
                    <span className="text-xs text-indigo-400 font-semibold tracking-wider uppercase">
                      {art.artist}
                    </span>
                    <h3 className="text-xl lg:text-2xl font-bold text-white tracking-tight leading-tight">
                      {art.title}
                    </h3>
                  </CardItem>
                  <CardItem translateZ="40">
                    <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-neutral-900 border border-neutral-800 text-neutral-400 whitespace-nowrap">
                      {art.year}
                    </span>
                  </CardItem>
                </div>

                {/* Description */}
                <CardItem
                  as="p"
                  translateZ="50"
                  className="text-neutral-400 text-sm mt-3 leading-relaxed min-h-[60px]"
                >
                  {art.description}
                </CardItem>

                {/* Artwork Media Canvas container */}
                <CardItem 
                  translateZ="100" 
                  className="w-full mt-6 relative overflow-hidden rounded-xl cursor-pointer group/image"
                  onClick={() => setSelectedArt(art)}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-65 group-hover/card:opacity-40 transition-opacity duration-300 pointer-events-none" />
                  <img
                    src={art.image}
                    className="h-64 w-full object-cover rounded-xl transition-all duration-500 scale-100 group-hover/card:scale-105 group-hover/card:shadow-2xl"
                    alt={art.title}
                    loading="lazy"
                  />
                  <div className="absolute bottom-3 left-3 right-3 z-20 flex justify-between items-center pointer-events-none">
                    <span className="text-xs font-medium text-neutral-300 backdrop-blur-md bg-black/40 px-2.5 py-1.5 rounded-md border border-white/5 truncate max-w-[60%]">
                      {art.medium}
                    </span>
                    <span className="flex items-center space-x-1 text-xs font-medium text-white backdrop-blur-md bg-black/40 px-2.5 py-1.5 rounded-md border border-white/5 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                      <Eye className="w-3 h-3" />
                      <span>View</span>
                    </span>
                  </div>
                </CardItem>

                {/* Card Footer Actions */}
                <div className="flex justify-between items-center mt-8 pt-4 border-t border-neutral-900">
                  <CardItem translateZ="30">
                    <button
                      onClick={(e: React.MouseEvent) => { e.stopPropagation(); handleLike(art.id); }}
                      className={`flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border transition-all duration-200 ${
                        liked[art.id]
                          ? "bg-rose-950/30 border-rose-500 text-rose-400"
                          : "bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-neutral-700"
                      }`}
                    >
                      <Heart className={`h-3.5 w-3.5 ${liked[art.id] ? "fill-rose-500 text-rose-500" : ""}`} />
                      <span>{likesState[art.id]}</span>
                    </button>
                  </CardItem>

                  <div className="flex space-x-2">
                    <CardItem translateZ="20">
                      <button className="p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors">
                        <Share2 className="h-3.5 w-3.5" />
                      </button>
                    </CardItem>
                    <CardItem translateZ="30">
                      <button 
                        onClick={(e: React.MouseEvent) => { e.stopPropagation(); setSelectedArt(art); }}
                        className="flex items-center space-x-1.5 px-4 py-2 rounded-lg bg-white text-black font-semibold text-xs hover:bg-neutral-200 transition-colors shadow-lg shadow-white/5"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        <span>Full View</span>
                      </button>
                    </CardItem>
                  </div>
                </div>
              </CardBody>
            </CardContainer>
          ))}
        </div>

        {/* Load More Button */}
        {visibleCount < ARTWORKS.length && (
          <div className="mt-16 flex justify-center animate-fade-in-up">
            <button
              onClick={loadMore}
              className="group flex items-center space-x-3 bg-neutral-900 border border-neutral-700 text-white px-8 py-4 rounded-full font-semibold text-sm hover:bg-neutral-800 hover:border-neutral-500 transition-all duration-300 shadow-xl"
            >
              <span>Load More Masterpieces</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        )}
      </div>

      {/* ═══ Premium Gallery Modal ═══ */}
      {selectedArt && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center"
          style={{ background: isDark ? 'rgba(0,0,0,0.92)' : 'rgba(0,0,0,0.4)', backdropFilter: 'blur(20px)' }}
          onClick={() => setSelectedArt(null)}
        >
          {/* Close Button */}
          <button
            onClick={(e) => { e.stopPropagation(); setSelectedArt(null); }}
            className={`absolute top-5 right-5 z-[210] flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-200 ${isDark ? 'bg-white/10 border-white/10 text-white hover:bg-white/20' : 'bg-black/10 border-black/10 text-black hover:bg-black/20'} hover:scale-110`}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Main Card */}
          <div
            className="relative flex flex-col lg:flex-row w-full max-w-[1100px] mx-4 rounded-3xl overflow-hidden shadow-[0_40px_120px_rgba(0,0,0,0.8)]"
            style={{ maxHeight: '88vh', background: isDark ? '#0a0a0a' : 'rgba(255,255,255,0.95)', border: isDark ? '1px solid rgba(255,255,255,0.08)' : '1px solid rgba(0,0,0,0.08)', backdropFilter: isDark ? 'none' : 'blur(20px)' }}
            onClick={(e) => e.stopPropagation()}
          >

            {/* ── Left: Image Canvas ── */}
            <div
              className="flex-shrink-0 w-full lg:w-[52%] flex items-center justify-center"
              style={{ background: isDark ? '#111111' : 'transparent', padding: '32px', minHeight: '320px' }}
            >
              <TiltedCard
                imageSrc={selectedArt.image}
                altText={selectedArt.title}
                captionText={`${selectedArt.artist} - ${selectedArt.title}`}
                containerHeight="100%"
                containerWidth="100%"
                imageHeight="100%"
                imageWidth="100%"
                rotateAmplitude={8}
                scaleOnHover={1.03}
                showMobileWarning={false}
                showTooltip={true}
                displayOverlayContent={false}
              />
            </div>

            {/* ── Right: Info Panel ── */}
            <div
              className="flex-1 flex flex-col justify-center overflow-y-auto"
              style={{
                padding: '48px 44px',
                background: isDark ? 'linear-gradient(160deg, #0f0f0f 0%, #0a0a0a 100%)' : 'transparent',
                borderLeft: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)',
              }}
            >
              {/* Artist label */}
              <span
                className="block text-xs font-bold tracking-[0.25em] uppercase mb-4"
                style={{ color: '#8b7cf6' }}
              >
                {selectedArt.artist}
              </span>

              {/* Title */}
              <h2
                className={`text-4xl lg:text-[2.8rem] font-light leading-[1.15] mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}
                style={{ letterSpacing: '-0.02em', fontFamily: 'Georgia, serif' }}
              >
                {selectedArt.title}
              </h2>

              {/* Thin divider */}
              <div className="w-12 h-px mb-8" style={{ background: 'rgba(139,124,246,0.5)' }} />

              {/* Description paragraphs */}
              <div className="space-y-4 overflow-y-auto pr-1" style={{ maxHeight: '34vh' }}>
                {selectedArt.detailedDescription.split('. ').map((sentence, idx, arr) => {
                  if (!sentence.trim()) return null;
                  return (
                    <p
                      key={idx}
                      className="text-sm leading-[1.9] text-neutral-400 font-light"
                    >
                      {sentence.trim()}{idx !== arr.length - 1 ? '.' : ''}
                    </p>
                  );
                })}
              </div>

              {/* Footer tags */}
              <div className="flex flex-wrap gap-2 mt-10 pt-6" style={{ borderTop: isDark ? '1px solid rgba(255,255,255,0.05)' : '1px solid rgba(0,0,0,0.05)' }}>
                <span className="px-3 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase text-neutral-400" style={{ background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)', border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)' }}>
                  {selectedArt.year}
                </span>
                <span className="px-3 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase text-neutral-400" style={{ background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)', border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)' }}>
                  {selectedArt.medium}
                </span>
                <span className="px-3 py-1 rounded-md text-[11px] font-semibold tracking-wider uppercase text-neutral-400" style={{ background: isDark ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.04)', border: isDark ? '1px solid rgba(255,255,255,0.06)' : '1px solid rgba(0,0,0,0.06)' }}>
                  Oil Painting
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

