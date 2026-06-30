"use client";

import React from "react";
import { CardBody, CardContainer, CardItem } from "@/components/ui/3d-card";

export default function ThreeDCardDemo() {
  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-gray-50 relative group/card  dark:hover:shadow-2xl dark:hover:shadow-indigo-500/[0.1] dark:bg-black/80 dark:border-white/[0.1] border-black/[0.1] w-auto sm:w-[30rem] h-auto rounded-2xl p-6 border backdrop-blur-md">
        <CardItem
          translateZ="50"
          className="text-2xl font-bold text-neutral-600 dark:text-white font-display tracking-tight"
        >
          Woman with a Parasol
        </CardItem>
        <CardItem
          as="p"
          translateZ="60"
          className="text-neutral-500 text-sm max-w-sm mt-2 dark:text-neutral-400"
        >
          By Claude Monet, 1875 — A masterpiece of Impressionism that captures his wife Camille and their son Jean strolling on a breezy, sun-dappled summer day.
        </CardItem>
        <CardItem translateZ="100" className="w-full mt-6">
          <img
            src="/art/parasol_opt.jpg"
            height="1000"
            width="1000"
            className="h-64 w-full object-cover rounded-xl group-hover/card:shadow-2xl border border-white/5"
            alt="Woman with a Parasol"
          />
        </CardItem>
        <div className="flex justify-between items-center mt-10">
          <CardItem
            translateZ={20}
            as="a"
            href="#collections"
            className="px-4 py-2 rounded-xl text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            Discover Art →
          </CardItem>
          <CardItem
            translateZ={20}
            as="a"
            href="#collections"
            className="px-5 py-2.5 rounded-xl bg-white dark:bg-white dark:text-black text-black text-xs font-bold hover:bg-neutral-200 transition-colors shadow-lg shadow-white/5"
          >
            Enter Gallery
          </CardItem>
        </div>
      </CardBody>
    </CardContainer>
  );
}
