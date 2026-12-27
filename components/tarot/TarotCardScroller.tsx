"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Sparkles, RotateCcw } from "lucide-react";
import { tarotDeck, type TarotCard } from "../../src/datasets/cards";

type ReadingTab = "overall" | "love" | "career" | "finance";

type TarotCardWithImage = TarotCard & {
  image?: string;
  img?: string;
  imageUrl?: string;
};

// Shuffle once when the component initializes so the deck is mixed on every visit.
const shuffleCards = (deck: TarotCardWithImage[]) => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export default function TarotCardScroller() {
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const rafRef = useRef<number | null>(null);
  const [cards] = useState<TarotCardWithImage[]>(() =>
    shuffleCards(tarotDeck as TarotCardWithImage[]),
  );
  const [selected, setSelected] = useState<TarotCardWithImage | null>(null);
  const [reversed, setReversed] = useState(false);
  const [tab, setTab] = useState<ReadingTab>("overall");

  // Direct DOM manipulation inside rAF eliminates React re-render lag during scrolling
  const updateArc = useCallback(() => {
    const container = deckRef.current;
    if (!container) return;

    const containerRect = container.getBoundingClientRect();
    const centerX = containerRect.left + containerRect.width / 2;
    const maxRadius = Math.max(containerRect.width * 0.46, 180);

    cards.forEach((card, idx) => {
      const el = cardRefs.current[idx];
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const rawOffset = (cardCenterX - centerX) / maxRadius;
      const clamped = Math.max(-1.25, Math.min(1.25, rawOffset));

      // Smooth parabola curve
      const curveFactor = clamped * clamped;
      const y = curveFactor * 34;
      const rotate = clamped * 8;
      const isSelected = selected?.name === card.name;
      const liftY = isSelected ? -22 : 0;
      const scale = isSelected ? 1.05 : 1;

      el.style.transform = `translate3d(0, ${y + liftY}px, 0) rotate(${rotate}deg) scale(${scale})`;
    });
  }, [cards, selected]);

  const scheduleArcUpdate = useCallback(() => {
    if (rafRef.current !== null) return;
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      updateArc();
    });
  }, [updateArc]);

  const centerDeck = useCallback(
    (behavior: ScrollBehavior = "auto") => {
      const container = deckRef.current;
      if (!container) return;

      const maxScroll = container.scrollWidth - container.clientWidth;
      if (maxScroll > 0) {
        container.scrollTo({
          left: maxScroll / 2,
          behavior,
        });
      }
      window.requestAnimationFrame(updateArc);
    },
    [updateArc],
  );

  // Center the deck on initial load / fresh screen & handle resize
  useEffect(() => {
    const timer = window.setTimeout(() => {
      centerDeck("auto");
    }, 50);

    window.addEventListener("resize", scheduleArcUpdate);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", scheduleArcUpdate);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [centerDeck, scheduleArcUpdate]);

  // Re-run arc positioning immediately when selection changes
  useEffect(() => {
    updateArc();
  }, [selected, updateArc]);

  const selectCard = (index: number) => {
    const picked = cards[index];
    if (selected?.name === picked.name) return;

    setSelected(picked);
    setReversed(false);
    setTab("overall");

    // Smoothly scroll the picked card toward the center
    const el = cardRefs.current[index];
    const container = deckRef.current;
    if (el && container) {
      // Measure the card and scroller in viewport coordinates. This remains
      // accurate even when cards overlap with negative margins.
      const cardRect = el.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const viewportCenter = containerRect.left + container.clientWidth / 2;
      const centerOffset = cardCenter - viewportCenter;

      container.scrollTo({
        left: container.scrollLeft + centerOffset,
        behavior: "smooth",
      });
    }
  };

  const getCardImage = (card: TarotCardWithImage) => {
    // Example: "The Fool" -> /TarotCardImages/Thefoolcard.avif
    const filename = card.name.replace(/[^a-z0-9]/gi, "").toLowerCase();
    return (
      card.image ||
      card.img ||
      card.imageUrl ||
      `/TarotCardImages/${filename}card.avif`
    );
  };

  const getReading = () => {
    if (!selected) return "";
    if (tab === "love") return selected.love;
    if (tab === "career") return selected.career;
    if (tab === "finance") return selected.finance;
    return reversed ? selected.reversed : selected.upright;
  };

  return (
    <section className="tarot-table relative min-h-screen w-full overflow-hidden  ">
      <div className="mx-auto flex w-full max-w-[760px] flex-col items-center">
        {/* Tarot deck with smooth arc & hardware-accelerated transitions */}
        <div className="w-full overflow-hidden py-2">
          <div
            ref={deckRef}
            onScroll={scheduleArcUpdate}
            className="flex h-[300px] w-full items-center overflow-x-auto overflow-y-hidden overscroll-x-contain px-[calc(50%_-_69px)] pb-10 pt-8 scroll-smooth    [scroll-snap-type:x_proximity] [-webkit-overflow-scrolling:touch] [touch-action:pan-x] sm:h-[315px] sm:px-[calc(50%_-_72.5px)]"
          >
            {cards.map((card, index) => {
              const isSelected = selected?.name === card.name;
              const cardImg = getCardImage(card);

              return (
                <button
                  key={card.name}
                  ref={(node) => {
                    cardRefs.current[index] = node;
                  }}
                  type="button"
                  className="group relative -ml-[86px] h-[220px] w-[138px] shrink-0 snap-center cursor-pointer border-0 bg-transparent p-0 will-change-transform transition-[box-shadow,filter] duration-300 ease-out first:ml-0 sm:-ml-[92px] sm:h-[235px] sm:w-[145px]"
                  style={{
                    zIndex: isSelected
                      ? cards.length + 10
                      : cards.length - index,
                    transformOrigin: "50% 120%",
                  }}
                  onClick={() => selectCard(index)}
                  aria-label={
                    isSelected
                      ? `${card.name} selected face up`
                      : `Select tarot card ${index + 1}`
                  }
                >
                  {isSelected ? (
                    <div
                      className={`relative flex h-full w-full flex-col items-center justify-between overflow-hidden rounded-[9px] border-2 border-[#b99a61] bg-gradient-to-br from-[#fffaf0] via-[#f6ebd6] to-[#e8d2a9] text-[#6d5432] shadow-[0_14px_32px_rgba(110,80,35,0.32)] ring-2 ring-[#d8bd89]/80 transition-transform duration-500 ease-out ${
                        reversed ? "rotate-180" : ""
                      }`}
                    >
                      {cardImg ? (
                        <>
                          <img
                            src={cardImg}
                            alt={card.name}
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2a1f10]/90 via-[#2a1f10]/55 to-transparent px-2 pb-2 pt-6 text-center">
                            <span className="block text-[9px] uppercase tracking-[0.2em] text-[#e8d2a9]">
                              {card.suit}
                            </span>
                            <span className="line-clamp-1 font-serif text-xs font-medium text-[#fffaf0] sm:text-sm">
                              {card.name}
                            </span>
                          </div>
                        </>
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-between px-2 py-3">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-[#a48248]">
                            {card.suit}
                          </span>
                          <span className="text-4xl text-[#a48248] sm:text-5xl">
                            {card.symbol}
                          </span>
                          <span className="line-clamp-2 text-center font-serif text-xs font-medium leading-tight text-[#6d5432] sm:text-sm">
                            {card.name}
                          </span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-around rounded-[9px] border-2 border-[#c5a66e] bg-gradient-to-br from-[#f8f0df] to-[#e9d9b9] text-[#a17d43] shadow-[0_5px_14px_rgba(70,48,20,0.2)] outline outline-1 outline-offset-[-8px] outline-[#b99a62] transition-transform duration-300 ease-out group-hover:-translate-y-3">
                      <span className="text-[22px]">✧</span>
                      <span className="text-[42px]">☾</span>
                      <span className="text-[22px]">✧</span>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Persistent Readings and Guidance Panel */}
        <div className="mt-4 w-full max-w-xl rounded-2xl border border-[#d8bd89] bg-[#fffaf0]/90 p-5 shadow-[0_12px_45px_rgba(126,96,48,0.10)] transition-all duration-500 sm:p-8">
          {selected ? (
            <div
              key={`${selected.name}-${reversed}`}
              className="flex animate-[fadeIn_0.45s_ease-out] flex-col items-center text-center"
            >
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#ad8c52]">
                {selected.suit}
              </p>

              <h2 className="mt-2 font-serif text-3xl text-[#6d5432]">
                {selected.name}
                {reversed && (
                  <span className="ml-2 text-base font-normal text-[#a48248]">
                    (Reversed)
                  </span>
                )}
              </h2>

              <button
                type="button"
                onClick={() => setReversed(!reversed)}
                className="mt-4 flex items-center gap-2 text-xs text-[#967746] transition-colors hover:text-[#634c2d]"
              >
                <RotateCcw size={14} />
                {reversed ? "Switch to Upright" : "Switch to Reversed"}
              </button>

              <div className="mt-6 flex flex-wrap justify-center gap-2">
                {(["overall", "love", "career", "finance"] as ReadingTab[]).map(
                  (item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setTab(item)}
                      className={`rounded-full px-4 py-2 text-xs capitalize transition-all duration-200 ${
                        tab === item
                          ? "bg-[#a9874e] text-white shadow-sm"
                          : "border border-[#dfcba6] text-[#8b7046] hover:bg-[#f6ebd6]/60"
                      }`}
                    >
                      {item === "overall" ? "General" : item}
                    </button>
                  ),
                )}
              </div>

              <div className="mt-7 w-full border-t border-[#e5d5b8] pt-6 text-left">
                <p className="mb-3 font-serif text-xl text-[#765a34]">
                  {tab === "overall"
                    ? reversed
                      ? "Reversed Meaning"
                      : "Your Message"
                    : tab === "love"
                      ? "Love & Relationships"
                      : tab === "career"
                        ? "Career & Opportunities"
                        : "Money & Abundance"}
                </p>

                <p className="text-sm leading-7 text-[#756b5d]">
                  {getReading()}
                </p>

                <p className="mb-2 mt-6 font-serif text-lg text-[#765a34]">
                  Guidance
                </p>

                <p className="text-sm leading-7 text-[#756b5d]">
                  {selected.guidance}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  setSelected(null);
                  setReversed(false);
                }}
                className="mt-7 text-xs text-[#a9874e] underline underline-offset-4 transition-colors hover:text-[#6d5432]"
              >
                Clear selection
              </button>
            </div>
          ) : (
            <div className="flex min-h-[260px] flex-col items-center justify-center py-6 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#dfcba6] bg-[#f8f0df] text-[#a9874e]">
                <Sparkles size={20} strokeWidth={1.6} />
              </div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-[#ad8c52]">
                Awaiting Your Draw
              </p>
              <h2 className="mt-2 font-serif text-2xl text-[#6d5432]">
                Focus on Your Question
              </h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#756b5d]">
                Scroll through the spread above and select the card that draws
                your intuition to reveal your message and guidance.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
