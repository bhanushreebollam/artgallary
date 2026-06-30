"use client";

import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Sparkles, User, RefreshCw, Palette } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

interface Message {
  sender: "curator" | "user";
  text: string;
  timestamp: string;
}

const PRESETS = [
  { question: "Tell me about the Digital Medium", tag: "Medium" },
  { question: "Who are the artists featured here?", tag: "Artists" },
  { question: "What is the concept behind Artistic?", tag: "Concept" }
];

const RESPONSES: Record<string, string> = {
  medium: "The digital medium in Artistic brings classical masterpieces to life through interactive, generative fluid dynamics. By interacting with the canvas, your cursor mimics a digital brush, injecting velocity and color into the space, creating a co-authored artwork between you and the system.",
  artists: "Artistic currently exhibits a curated selection of history's greatest masters: Leonardo da Vinci, Vincent van Gogh, Johannes Vermeer, Francisco Goya, and Claude Monet. Their timeless visions are presented through an experimental, interactive lens.",
  concept: "Artistic is an experimental space where classical fine art and modern digital techniques coalesce. We believe art shouldn't just be viewed—it should be experienced. The gallery reacts to your presence, creating a unique, living interpretation of art history.",
  default: "I am Artistic's AI Curator. I can guide you through our experimental digital medium, provide details on the classic masterpieces and artists we feature, or explain the philosophy of our gallery. What would you like to explore?"
};

export default function VirtualCurator() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "curator",
      text: "Welcome to Artistic Gallery. I am your virtual curator. I can explain the experimental digital medium, share insights about the featured artworks, or discuss our curatorial concept. What would you like to explore?",
      timestamp: "Now"
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTop = scrollAreaRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMessage: Message = {
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");

    // Simulate curator typing
    setTimeout(() => {
      const cleanText = text.toLowerCase().replace(/[^a-z0-9\s]/g, "");
      let reply = RESPONSES.default;

      if (cleanText.includes("medium") || cleanText.includes("digital") || cleanText.includes("fluid") || cleanText.includes("interactive")) {
        reply = RESPONSES.medium;
      } else if (cleanText.includes("artist") || cleanText.includes("who") || cleanText.includes("monet") || cleanText.includes("gogh") || cleanText.includes("vinci") || cleanText.includes("vermeer")) {
        reply = RESPONSES.artists;
      } else if (cleanText.includes("concept") || cleanText.includes("philosophy") || cleanText.includes("artistic") || cleanText.includes("gallery")) {
        reply = RESPONSES.concept;
      }

      setMessages(prev => [
        ...prev,
        {
          sender: "curator",
          text: reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 850);
  };

  return (
    <Card className="bg-neutral-950/80 border-neutral-900 text-neutral-100 flex flex-col h-[520px] shadow-2xl backdrop-blur-xl">
      <CardHeader className="border-b border-neutral-900 p-4">
        <div className="flex items-center space-x-2">
          <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Palette className="h-4 w-4 text-white" />
          </div>
          <div>
            <CardTitle className="text-sm font-semibold tracking-wider uppercase">AI Gallery Curator</CardTitle>
            <CardDescription className="text-xs text-neutral-500">Exhibition Intelligence</CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent ref={scrollAreaRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"} items-end space-x-2`}
          >
            {msg.sender === "curator" && (
              <div className="h-6 w-6 rounded-full bg-indigo-950 flex items-center justify-center border border-indigo-800 text-[10px] font-bold text-indigo-300">
                AC
              </div>
            )}
            <div
              className={`max-w-[75%] rounded-2xl p-3 text-sm leading-relaxed ${
                msg.sender === "user"
                  ? "bg-white text-black rounded-br-none"
                  : "bg-neutral-900 border border-neutral-800 text-neutral-300 rounded-bl-none"
              }`}
            >
              <p>{msg.text}</p>
              <span className="block text-[9px] text-neutral-500 mt-1 text-right">{msg.timestamp}</span>
            </div>
            {msg.sender === "user" && (
              <div className="h-6 w-6 rounded-full bg-neutral-800 flex items-center justify-center border border-neutral-700 text-[10px] text-neutral-400">
                <User className="h-3.5 w-3.5" />
              </div>
            )}
          </div>
        ))}
      </CardContent>

      <CardFooter className="p-3 border-t border-neutral-900 flex flex-col space-y-3">
        {/* Preset chips */}
        <div className="flex flex-wrap gap-1.5 w-full">
          {PRESETS.map((p) => (
            <button
              key={p.tag}
              onClick={() => handleSend(p.question)}
              className="text-[10px] font-semibold bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white px-2.5 py-1 rounded-md transition-colors"
            >
              {p.question}
            </button>
          ))}
        </div>

        {/* Input box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(inputValue);
          }}
          className="flex w-full items-center space-x-2 bg-neutral-900 border border-neutral-800 rounded-xl p-1.5 focus-within:border-indigo-500/50 transition-colors"
        >
          <input
            type="text"
            placeholder="Ask anything about the gallery..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-transparent border-0 outline-none ring-0 text-sm placeholder-neutral-500 text-white px-2 py-1"
          />
          <button
            type="submit"
            className="h-8 w-8 rounded-lg bg-white hover:bg-neutral-200 text-black flex items-center justify-center transition-all duration-200 hover:scale-105"
          >
            <Send className="h-3.5 w-3.5" />
          </button>
        </form>
      </CardFooter>
    </Card>
  );
}
