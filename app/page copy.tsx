"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import HeaderDrawer from "@/components/HeaderDrawer";
import ReadingModeToggle, { type ReadingMode } from "@/components/ReadingModeToggle";
import TarotCardScroller from "@/components/tarot/TarotCardScroller";

const modeContent: Record<ReadingMode, { eyebrow: string; title: string; description: string; prompt: string; detail: string }> = {
  daily: {
    eyebrow: "Your moment of reflection",
    title: "What does today want you to notice?",
    description: "Pause, take a breath, and choose a card. Let its traditional meaning offer a fresh perspective on the day ahead.",
    prompt: "A message for your day",
    detail: "Approach the day with curiosity. Notice the patterns, opportunities, and small decisions asking for your attention.",
  },
  love: {
    eyebrow: "The language of the heart",
    title: "Explore the energy around love.",
    description: "Reflect on connection, communication, emotional needs, and the relationship patterns you may be ready to understand.",
    prompt: "Love & relationships",
    detail: "Bring your attention back to what feels mutual, honest, and emotionally nourishing. A reading is a prompt for reflection, not a guarantee of another person's feelings or actions.",
  },
  career: {
    eyebrow: "Purpose & direction",
    title: "Find perspective on your next step.",
    description: "Use the cards to reflect on your ambitions, choices, work relationships, and the direction you want to take.",
    prompt: "Career & purpose",
    detail: "Consider where your skills are growing and which practical next step is within your control. Let the reading support your thinking, not replace your judgment.",
  },
  abundance: {
    eyebrow: "Growth & opportunity",
    title: "Make space for a new perspective on abundance.",
    description: "Reflect on your relationship with resources, opportunity, confidence, and the habits that support long-term stability.",
    prompt: "Money & abundance",
    detail: "Look for grounded ways to build stability and recognise opportunities. Tarot is for reflection and should not be used as financial advice or prediction.",
  },
};

export default function HomePage() {
  const [mode, setMode] = useState<ReadingMode>("daily");
  const content = modeContent[mode];

  return (
    <main className="min-h-screen overflow-hidden bg-[#faf7f0] text-[#6e5a3e]">
      <HeaderDrawer />

      <section className="relative px-5 pb-8 pt-14 text-center sm:pb-12 sm:pt-20">
        <div className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 text-[#b99a61]/35">
          <Sparkles size={22} strokeWidth={1.2} />
        </div>
        <p className="text-[9px] uppercase tracking-[0.42em] text-[#ae9164] sm:text-[10px]">A moment with the cards</p>
        <h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl font-normal leading-[1.12] tracking-[-0.025em] text-[#6b5435] sm:text-6xl">
          Find clarity in the <span className="italic text-[#a98755]">unknown.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-[#8c7d68] sm:text-base">
          Take a breath. Set an intention. Let the cards invite a moment of reflection.
        </p>
        <a href="#your-reading" className="mt-7 inline-flex items-center gap-2 text-[9px] uppercase tracking-[0.24em] text-[#a18150] transition hover:text-[#6e5738]">
          Explore your reading <ArrowDown size={13} />
        </a>
      </section>

      <section id="your-reading" className="scroll-mt-24">
        <div className="mb-5 text-center">
          <p className="text-[9px] uppercase tracking-[0.32em] text-[#ad9164]">Choose your focus</p>
          <h2 className="mt-2 font-serif text-2xl font-normal text-[#70583a] sm:text-3xl">What is on your mind?</h2>
        </div>
        <ReadingModeToggle value={mode} onChange={setMode} />

        <div className="mx-auto mt-8 max-w-4xl px-5 text-center">
          <p className="text-[9px] uppercase tracking-[0.32em] text-[#b09262]">{content.eyebrow}</p>
          <h3 className="mt-3 font-serif text-2xl font-normal text-[#6e5738] sm:text-3xl">{content.title}</h3>
          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-[#8b7c67]">{content.description}</p>
        </div>

        <div className="mt-2">
          <TarotCardScroller />
        </div>

        <div className="mx-auto -mt-5 max-w-4xl px-5 pb-16 sm:px-8">
          <div className="relative overflow-hidden rounded-[26px] border border-[#e6d8c1] bg-[#f4eee3] px-6 py-8 text-center sm:px-12 sm:py-11">
            <div className="pointer-events-none absolute -right-8 -top-10 text-[#c2a675]/20"><Sparkles size={130} strokeWidth={0.7} /></div>
            <p className="relative text-[9px] uppercase tracking-[0.32em] text-[#a88a5c]">{content.prompt}</p>
            <p className="relative mx-auto mt-4 max-w-2xl font-serif text-xl leading-relaxed text-[#70583a] sm:text-2xl">{content.detail}</p>
            <Link href="/booking" className="relative mt-7 inline-flex items-center gap-3 rounded-full bg-[#9e8051] px-7 py-3.5 text-[10px] uppercase tracking-[0.18em] text-white shadow-[0_6px_18px_rgba(112,83,42,0.15)] transition hover:-translate-y-0.5 hover:bg-[#886b40]">
              Book a personal reading <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#e9dfcf] px-5 py-8 text-center">
        <p className="font-serif text-lg tracking-[0.2em] text-[#725a3a]">ENIGMA TAROT</p>
        <p className="mt-2 text-[9px] tracking-[0.18em] text-[#a18d70]">INTUITION · REFLECTION · CLARITY</p>
        <p className="mt-4 text-[10px] leading-5 text-[#a18d70]">Tarot readings are intended for personal reflection and entertainment.</p>
      </footer>
    </main>
  );
}
