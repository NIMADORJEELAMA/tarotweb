"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, ArrowRight, Sparkles } from "lucide-react";

export type Reading = {
  title: string;
  price: number;
  originalPrice: number;
  description: string;
  details: string[];
  image?: string;
};
type Props = {
  reading: Reading | null;
  onClose: () => void;
};

export default function ReadingDetailsModal({ reading, onClose }: Props) {
  useEffect(() => {
    if (!reading) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [reading, onClose]);

  if (!reading) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#302719]/50 px-4 py-6 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="reading-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-[28px] border border-[#e6d8c1] bg-[#faf7f0] shadow-2xl animate-in fade-in zoom-in-95 duration-200"
      >
        {/* Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 z-10 rounded-full border border-[#e5d8c2] p-2 text-[#8c7654] transition hover:bg-[#eee5d6]"
        >
          <X size={17} />
        </button>

        <div className="px-7 pb-8 pt-10 sm:px-9">
          {/* Heading */}
          <div className="text-center">
            <Sparkles
              size={23}
              strokeWidth={1.2}
              className="mx-auto mb-4 text-[#b09262]"
            />

            <p className="text-[9px] uppercase tracking-[0.35em] text-[#ad9164]">
              Your Personal Tarot Reading
            </p>

            <h2
              id="reading-title"
              className="mt-3 font-serif text-3xl text-[#70583a]"
            >
              {reading.title}
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#8c7d68]">
              {reading.description}
            </p>
          </div>

          {/* Price & Discount */}
          <div className="my-7 rounded-2xl border border-[#e6d8c1] bg-[#f4eee3] px-5 py-6 text-center">
            {reading.originalPrice > reading.price && (
              <span className="inline-block rounded-full bg-[#9e8051] px-4 py-1.5 text-[9px] font-medium uppercase tracking-[0.18em] text-white">
                {Math.round(
                  ((reading.originalPrice - reading.price) /
                    reading.originalPrice) *
                    100,
                )}
                % OFF
              </span>
            )}

            <p className="mt-4 text-[9px] uppercase tracking-[0.3em] text-[#a88a5c]">
              Your Reading Price
            </p>

            <div className="mt-2 flex items-center justify-center gap-3">
              <span className="font-serif text-xl text-[#aa9a81] line-through">
                ${reading.originalPrice}
              </span>

              <span className="font-serif text-4xl text-[#80643e]">
                ${reading.price}
              </span>
            </div>

            {reading.originalPrice > reading.price && (
              <p className="mt-2 text-xs text-[#927b59]">
                You save ${reading.originalPrice - reading.price}
              </p>
            )}
          </div>

          {/* What's included */}
          <div>
            <h3 className="mb-4 font-serif text-xl text-[#70583a]">
              What you'll explore
            </h3>

            <ul className="space-y-3">
              {reading.details.map((detail, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-6 text-[#85745d]"
                >
                  <Sparkles
                    size={14}
                    className="mt-1 shrink-0 text-[#b09262]"
                  />
                  {detail}
                </li>
              ))}
            </ul>
          </div>

          {/* Booking */}
          <Link
            href={`/booking?reading=${encodeURIComponent(reading.title)}`}
            className="mt-8 flex w-full items-center justify-center gap-3 rounded-full bg-[#9e8051] px-6 py-4 text-[10px] uppercase tracking-[0.2em] text-white shadow-[0_6px_18px_rgba(112,83,42,0.15)] transition hover:-translate-y-0.5 hover:bg-[#886b40]"
          >
            Book Now <ArrowRight size={15} />
          </Link>

          <p className="mt-4 text-center text-[10px] text-[#a18d70]">
            Your reading will be prepared personally for you.
          </p>
        </div>
      </div>
    </div>
  );
}
