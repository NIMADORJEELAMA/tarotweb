"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Sparkles,
  House,
  Layers3,
  BookOpen,
  CalendarDays,
  MessageCircle,
  Instagram,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "/", icon: House },
  { label: "Explore the Cards", href: "/cards", icon: Layers3 },
  { label: "Tarot Guide", href: "/guide", icon: BookOpen },
  { label: "Book a Reading", href: "/booking", icon: CalendarDays },
  { label: "Contact", href: "/contact", icon: MessageCircle },
];

export default function HeaderDrawer() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#e9dfcf] bg-[#faf7f0]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={open}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[#e4d8c5] text-[#725c3e] transition hover:bg-[#f0e8da]"
          >
            <Menu size={20} strokeWidth={1.6} />
          </button>

          <Link
            href="/"
            className="group flex flex-col items-center leading-none"
          >
            <span className="font-serif text-[20px] tracking-[0.2em] text-[#6e5738]">
              ENIGMA
            </span>
            <span className="mt-1 text-[10px] tracking-[0.48em] text-[#ad9164]">
              TAROT
            </span>
          </Link>

          <Link
            href="/booking"
            className="rounded-full border border-[#b99b6a] px-4 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#80643d] transition hover:bg-[#a98755] hover:text-white sm:px-5"
          >
            Book a reading
          </Link>
        </div>
      </header>

      {open && (
        <div className="fixed inset-0 z-50">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 cursor-default bg-[#2e261c]/40 backdrop-blur-[2px]"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Main navigation"
            className="absolute left-0 top-0 flex h-full w-[min(88vw,390px)] flex-col border-r border-[#e8dcc8] bg-[#fbf8f1] px-7 py-7 shadow-2xl animate-[drawerIn_220ms_ease-out]"
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-serif text-2xl tracking-[0.18em] text-[#6e5738]">
                  ENIGMA
                </p>
                <p className="mt-1 text-[9px] tracking-[0.45em] text-[#ad9164]">
                  TAROT
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e4d8c5] text-[#80694a] hover:bg-[#f0e8da]"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>

            <div className="my-9 flex items-center gap-3 text-[#b39566]">
              <span className="h-px flex-1 bg-[#e6dac7]" />
              <Sparkles size={15} strokeWidth={1.3} />
              <span className="h-px flex-1 bg-[#e6dac7]" />
            </div>

            <p className="mb-4 text-[9px] uppercase tracking-[0.28em] text-[#ae9876]">
              Discover
            </p>
            <nav className="space-y-1">
              {navigation.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="group flex items-center gap-4 rounded-xl px-3 py-3.5 text-sm text-[#6f604c] transition hover:bg-[#f1eadf] hover:text-[#8b6b3f]"
                >
                  <Icon
                    size={17}
                    strokeWidth={1.5}
                    className="text-[#b09262]"
                  />
                  <span>{label}</span>
                  <span className="ml-auto translate-x-[-4px] opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100">
                    →
                  </span>
                </Link>
              ))}
            </nav>

            <div className="mt-auto rounded-2xl border border-[#e7dac5] bg-[#f5efe4] p-5">
              <Sparkles
                size={18}
                className="text-[#ad8c58]"
                strokeWidth={1.4}
              />
              <p className="mt-3 font-serif text-xl text-[#725a39]">
                A little clarity can change everything.
              </p>
              <p className="mt-2 text-xs leading-6 text-[#8b7b65]">
                Explore the cards or book a personal reading for thoughtful
                guidance.
              </p>
              <Link
                href="/booking"
                onClick={() => setOpen(false)}
                className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#947344]"
              >
                Begin your reading <span>→</span>
              </Link>
            </div>

            <div className="mt-6 flex items-center justify-between text-[10px] tracking-[0.12em] text-[#a18c6d]">
              <span>© {new Date().getFullYear()} ENIGMA TAROT</span>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="hover:text-[#80643d]"
              >
                <Instagram size={16} />
              </a>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
