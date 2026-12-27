"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HeaderDrawer from "@/components/HeaderDrawer";
import TarotCardScroller from "@/components/tarot/TarotCardScroller";

import ReadingDetailsModal, {
  type Reading,
} from "@/components/ReadingDetailsModal";
type HomeTab = "try" | "booking";

const readings: Reading[] = [
  {
    title: "Simple Yes/No",
    image: "/TarotCardImages/img1.png",
    price: 1,
    description: "A quick reading for a question on your mind.",
    originalPrice: 20,
    details: [
      "A focused response to your specific question.",
      "Insight into the energy surrounding your situation.",
      "A short explanation of the cards drawn.",
    ],
  },
  {
    title: "One Question",
    image: "/TarotCardImages/img2.png",
    price: 4,
    description: "Explore one important question in greater depth.",
    originalPrice: 20,
    details: [
      "A detailed interpretation of your question.",
      "Explore the circumstances surrounding your situation.",
      "Practical guidance and a fresh perspective.",
    ],
  },
  {
    title: "Career Reading",
    image: "/TarotCardImages/img3.png",
    price: 8,
    description: "Explore your professional path and ambitions.",
    originalPrice: 20,
    details: [
      "Your current career situation.",
      "Potential opportunities and challenges.",
      "Guidance on your next professional steps.",
    ],
  },
  {
    title: "Love Reading",
    image: "/TarotCardImages/img4.png",
    price: 12,
    description: "Understand the dynamics of your love life.",
    originalPrice: 20,
    details: [
      "The current energy of your connection.",
      "Relationship patterns and emotional dynamics.",
      "Potential challenges and future direction.",
      "Personalised guidance from the cards.",
    ],
  },
  {
    title: "General Reading",
    image: "/TarotCardImages/img5.png",
    price: 12,
    description: "A broader look at the important areas of your life.",
    originalPrice: 20,
    details: [
      "The overall energy surrounding you.",
      "Important themes and areas needing attention.",
      "Opportunities and challenges.",
      "Personalised guidance for moving forward.",
    ],
  },
  {
    title: "Year Ahead",
    image: "/TarotCardImages/img6.png",
    price: 18,
    description: "Explore the themes of the year ahead.",
    originalPrice: 20,
    details: [
      "Major themes and opportunities.",
      "Love, career and personal growth.",
      "Potential challenges to be mindful of.",
      "Guidance for the months ahead.",
    ],
  },
  {
    title: "Guidance & Clarity",
    image: "/TarotCardImages/img6.png",
    price: 22,
    description: "Find perspective when you're feeling uncertain.",
    originalPrice: 20,
    details: [
      "Explore the situation causing uncertainty.",
      "Understand hidden patterns and influences.",
      "Consider possible paths forward.",
      "Personalised guidance and clarity.",
    ],
  },
  {
    title: "Emergency Reading",
    image: "/TarotCardImages/img6.png",
    price: 30,
    description: "A focused reading for an urgent situation.",
    originalPrice: 20,
    details: [
      "Explore the immediate situation.",
      "Understand the challenges involved.",
      "Identify what deserves your attention.",
      "Focused guidance for your next steps.",
    ],
  },
];

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<HomeTab>("booking");
  const [selectedReading, setSelectedReading] = useState<Reading | null>(null);
  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f8f1e5_0%,#fffaf1_35%,#eee2ce_70%,#f8f2e8_100%)] text-[#6e5a3e]">
      {/* Premium ambient background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 top-40 h-[420px] w-[420px] rounded-full bg-[#d8bd89]/20 blur-[120px]" />

        <div className="absolute -right-40 top-[650px] h-[500px] w-[500px] rounded-full bg-[#b89a70]/15 blur-[140px]" />

        <div className="absolute -bottom-20 left-1/3 h-[400px] w-[400px] rounded-full bg-[#ead9b9]/30 blur-[120px]" />
      </div>

      {/* Existing Navbar */}
      <HeaderDrawer />

      {/* Scrollable Hero Images */}
      <section className="w-full px-4 pt-6 pb-7 sm:px-6 lg:px-8">
        <div className="relative h-[160px] w-full overflow-hidden rounded-xl md:h-[730px]">
          <img
            src="/ENIGMATAROTWALLPAPER.png"
            alt="Enigma Tarot"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
        </div>
      </section>

      {/* Two-option Toggle */}
      <section className="mx-auto max-w-5xl px-5">
        <div className="mx-auto mb-1 flex max-w-[380px] rounded-full border border-[#e5d8c2] bg-[#f2ecdf] p-1.5">
          <button
            type="button"
            onClick={() => setActiveTab("booking")}
            className={`flex-1 rounded-full px-5 py-3 text-[10px] uppercase tracking-[0.18em] transition-all duration-300 ${
              activeTab === "booking"
                ? "bg-[#9e8051] text-white shadow-md"
                : "text-[#927b59] hover:text-[#6e5738]"
            }`}
          >
            Booking Lists
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("try")}
            className={`flex-1 rounded-full px-5 py-3 text-[10px] uppercase tracking-[0.18em] transition-all duration-300 ${
              activeTab === "try"
                ? "bg-[#9e8051] text-white shadow-md"
                : "text-[#927b59] hover:text-[#6e5738]"
            }`}
          >
            Try Yourself
          </button>
        </div>

        {/* Try Yourself */}
        {activeTab === "try" && (
          <div>
            <TarotCardScroller />
          </div>
        )}

        {activeTab === "booking" && (
          <div className="mx-auto max-w-3xl pb-16 mt-2">
            <div className="mb-8 text-center">
              <p className="text-[9px] uppercase tracking-[0.3em] text-[#ad9164]">
                Personal Tarot Sessions
              </p>

              <h2 className="mt-3 font-serif text-3xl text-[#70583a]">
                Choose Your Reading
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {readings.map((reading) => (
                <div
                  key={reading.title}
                  className="group rounded-2xl bg-gradient-to-br from-[#f8e7b5] via-[#b58a45] to-[#e5c98c] p-[1.8px] shadow-[0_5px_20px_rgba(151,112,48,0.12)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(151,112,48,0.22)]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedReading(reading)}
                    className="relative flex min-h-[145px] w-full items-center justify-between gap-4 overflow-hidden rounded-[14px] bg-gradient-to-br from-[#fffdf8] via-[#fbf5e9] to-[#f0e4d0] p-5 text-left transition-all duration-300 hover:from-[#fffaf0] hover:to-[#eee0c8]"
                  >
                    {/* Decorative background image */}
                    {reading.image && (
                      <img
                        src={reading.image}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-5 -right-4 h-32 w-32 object-contain opacity-40 transition-all duration-500 group-hover:scale-110 group-hover:opacity-55"
                      />
                    )}

                    {/* Subtle golden glow */}
                    <div className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full bg-[#d9bd85]/20 blur-2xl" />

                    {/* Reading content */}
                    <div className="relative z-10 max-w-[85%]">
                      <h3 className="font-serif text-lg text-[#70583a] transition-colors group-hover:text-[#98713c]">
                        {reading.title}
                      </h3>

                      <p className="mt-2 text-xs leading-5 text-[#96866f]">
                        {reading.description}
                      </p>

                      <div className="mt-4 flex items-center gap-2">
                        <span className="font-serif text-lg text-[#9e8051]">
                          ${reading.price}
                        </span>
                        <span className="h-px w-8 bg-gradient-to-r from-[#b58a45] to-transparent" />
                      </div>
                    </div>

                    {/* Decorative corner symbol */}
                    <span className="absolute bottom-3 right-4 z-10 font-serif text-lg text-[#b58a45]/70 transition-transform duration-500 group-hover:rotate-45">
                      ✧
                    </span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
      <ReadingDetailsModal
        reading={selectedReading}
        onClose={() => setSelectedReading(null)}
      />
      {/* Existing Footer */}
      <footer className="border-t border-[#e9dfcf] px-5 py-8 text-center">
        <p className="font-serif text-lg tracking-[0.2em] text-[#725a3a]">
          ENIGMA TAROT
        </p>
        <p className="mt-2 text-[9px] tracking-[0.18em] text-[#a18d70]">
          INTUITION · REFLECTION · CLARITY
        </p>
        <p className="mt-4 text-[10px] leading-5 text-[#a18d70]">
          Tarot readings are intended for personal reflection and entertainment.
        </p>
      </footer>
    </main>
  );
}
