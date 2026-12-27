"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Sparkles,
  Lock,
  Mail,
  User,
  Phone,
  MessageSquare,
} from "lucide-react";

type BookingDetails = {
  name: string;
  email: string;
  phone: string;
  questions: string;
};

type ReadingConfig = {
  price: number;
  paymentUrl: string;
};

// Replace the placeholder URLs with your actual Razorpay Payment Page / Link URLs
const READINGS_CONFIG: Record<string, ReadingConfig> = {
  "Simple Yes/No": {
    price: 1,
    paymentUrl: "https://pages.razorpay.com/pl_UCnut2NyjylMI4/view",
  },
  "One Question": {
    price: 4,
    paymentUrl: "https://pages.razorpay.com/pl_UEmuYHO7pBbDVi/view",
  },
  "Career Reading": {
    price: 8,
    paymentUrl: "https://pages.razorpay.com/pl_UEn0bAsWl9rZOf/view",
  },
  "Love Reading": {
    price: 12,
    paymentUrl: "https://pages.razorpay.com/pl_UEn2OwNeUV5maI/view",
  },

  "General Reading": {
    price: 12,
    paymentUrl: "https://pages.razorpay.com/pl_UEn3Z4N3AtOmmF/view",
  },
  "Year Ahead": {
    price: 18,
    paymentUrl: "https://pages.razorpay.com/pl_UEn4lCWuHFMR6g/view",
  },

  "Guidance & Clarity": {
    price: 22,
    paymentUrl: "https://pages.razorpay.com/pl_UEn5riyE5WZtSv/view",
  },
  "Emergency Reading": {
    price: 30,
    paymentUrl: "https://pages.razorpay.com/pl_UEn6ulNE2rlvFN/view",
  },
};

export default function BookingPage() {
  const [step, setStep] = useState<1 | 2>(1);
  const [readingTitle, setReadingTitle] = useState("");
  const [isLoaded, setIsLoaded] = useState(false);
  const [booking, setBooking] = useState<BookingDetails>({
    name: "",
    email: "",
    phone: "",
    questions: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setReadingTitle(params.get("reading") || "");
    setIsLoaded(true);
  }, []);

  const selectedReading = READINGS_CONFIG[readingTitle];
  const price = selectedReading?.price ?? 0;

  const updateBooking = (field: keyof BookingDetails, value: string) => {
    setBooking((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedReading) {
      alert("Invalid reading selected. Please go back and choose a reading.");
      return;
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBack = () => {
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(135deg,#f8f1e5_0%,#fffaf1_45%,#efe4d2_80%,#f7efe2_100%)] px-4 py-8 text-[#5c4a32] sm:px-6 sm:py-16">
      {/* Ambient Atmospheric Glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#d8bd89]/25 blur-[100px] sm:h-[28rem] sm:w-[28rem] sm:blur-[130px]" />
        <div className="absolute -right-24 bottom-10 h-72 w-72 rounded-full bg-[#b89a70]/20 blur-[100px] sm:h-[28rem] sm:w-[28rem] sm:blur-[130px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-xl sm:max-w-2xl">
        {/* Header / Brand */}
        <header className="mb-8 text-center sm:mb-10">
          <Link
            href="/"
            className="inline-block font-serif text-lg tracking-[0.28em] text-[#6b5335] transition hover:opacity-80 sm:text-xl"
          >
            ENIGMA TAROT
          </Link>

          <div className="mt-3 flex items-center justify-center gap-3 text-[#b39463]">
            <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#c5a879]" />
            <Sparkles size={13} className="opacity-90" />
            <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#c5a879]" />
          </div>

          <h1 className="mt-4 font-serif text-2xl tracking-wide text-[#4f3d26] sm:mt-5 sm:text-4xl">
            {step === 1 ? "Your Personal Reading" : "Complete Your Booking"}
          </h1>

          <p className="mx-auto mt-2.5 max-w-md text-xs leading-relaxed text-[#8a7962] sm:text-sm">
            {step === 1
              ? "Share a few details about yourself and the guidance you seek."
              : "Review your details and finalize your session securely."}
          </p>
        </header>

        {/* Step Indicator */}
        <nav
          aria-label="Booking progress"
          className="mb-7 flex items-center justify-center gap-3 sm:mb-9"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#9e8051] text-xs font-medium text-white shadow-sm transition-all sm:h-9 sm:w-9 sm:text-sm">
              {step === 1 ? "1" : <Check size={16} />}
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.2em] text-[#806b4e] sm:inline">
              Details
            </span>
          </div>

          <div className="h-px w-12 bg-[#d5c09e] sm:w-20">
            <div
              className={`h-full bg-[#9e8051] transition-all duration-500 ${
                step === 2 ? "w-full" : "w-0"
              }`}
            />
          </div>

          <div className="flex items-center gap-2">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-medium transition-all sm:h-9 sm:w-9 sm:text-sm ${
                step === 2
                  ? "bg-[#9e8051] text-white shadow-sm"
                  : "border border-[#c5a879] bg-white/40 text-[#9e8051]"
              }`}
            >
              2
            </span>
            <span
              className={`hidden text-[10px] font-medium uppercase tracking-[0.2em] sm:inline ${
                step === 2 ? "text-[#806b4e]" : "text-[#b09d81]"
              }`}
            >
              Payment
            </span>
          </div>
        </nav>

        {/* Main Card */}
        <div className="overflow-hidden rounded-3xl border border-[#e3d0ad]/90 bg-gradient-to-br from-[#fffdf9]/95 via-[#fbf5e9]/95 to-[#f3e8d7]/95 shadow-[0_20px_60px_rgba(112,83,42,0.1)] backdrop-blur-sm sm:rounded-[32px]">
          {step === 1 ? (
            <form onSubmit={handleNext} className="p-5 sm:p-10">
              <div className="mb-6 sm:mb-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#ad9164]">
                  Step 01
                </p>
                <h2 className="mt-1.5 font-serif text-xl text-[#4f3d26] sm:text-2xl">
                  Personal Information
                </h2>
              </div>

              <div className="space-y-4 sm:space-y-5">
                {/* Full Name */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#756045]">
                    <User size={13} className="text-[#a9874e]" />
                    Full Name <span className="text-[#b58a45]">*</span>
                  </label>
                  <input
                    required
                    type="text"
                    autoComplete="name"
                    value={booking.name}
                    onChange={(e) => updateBooking("name", e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-[#e3d3b8] bg-white/80 px-4 py-3 text-base text-[#5c4a32] placeholder:text-[#b8a993] outline-none transition focus:border-[#b58a45] focus:bg-white focus:ring-2 focus:ring-[#b58a45]/15 sm:py-3.5 sm:text-sm"
                  />
                </div>

                {/* Email & Phone Grid on larger screens */}
                <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#756045]">
                      <Mail size={13} className="text-[#a9874e]" />
                      Email Address <span className="text-[#b58a45]">*</span>
                    </label>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={booking.email}
                      onChange={(e) => updateBooking("email", e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#e3d3b8] bg-white/80 px-4 py-3 text-base text-[#5c4a32] placeholder:text-[#b8a993] outline-none transition focus:border-[#b58a45] focus:bg-white focus:ring-2 focus:ring-[#b58a45]/15 sm:py-3.5 sm:text-sm"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#756045]">
                      <Phone size={13} className="text-[#a9874e]" />
                      Phone Number <span className="text-[#b58a45]">*</span>
                    </label>
                    <input
                      required
                      type="tel"
                      autoComplete="tel"
                      value={booking.phone}
                      onChange={(e) => updateBooking("phone", e.target.value)}
                      placeholder="Enter phone number"
                      className="w-full rounded-xl border border-[#e3d3b8] bg-white/80 px-4 py-3 text-base text-[#5c4a32] placeholder:text-[#b8a993] outline-none transition focus:border-[#b58a45] focus:bg-white focus:ring-2 focus:ring-[#b58a45]/15 sm:py-3.5 sm:text-sm"
                    />
                  </div>
                </div>

                {/* Questions */}
                <div>
                  <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-[#756045]">
                    <MessageSquare size={13} className="text-[#a9874e]" />
                    Your Doubts or Questions
                  </label>
                  <textarea
                    rows={4}
                    value={booking.questions}
                    onChange={(e) => updateBooking("questions", e.target.value)}
                    placeholder="Share your situation or what you would like clarity on..."
                    className="w-full resize-none rounded-xl border border-[#e3d3b8] bg-white/80 px-4 py-3 text-base text-[#5c4a32] placeholder:text-[#b8a993] outline-none transition focus:border-[#b58a45] focus:bg-white focus:ring-2 focus:ring-[#b58a45]/15 sm:py-3.5 sm:text-sm"
                  />
                </div>
              </div>

              {/* Delivery Note */}
              <div className="mt-6 rounded-2xl border border-[#dfc99f]/80 bg-[#f4ead8]/80 p-4">
                <div className="flex gap-3">
                  <Sparkles
                    size={17}
                    className="mt-0.5 shrink-0 text-[#a9874e]"
                  />
                  <div>
                    <p className="text-xs font-semibold text-[#6e5534]">
                      Delivery Format
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#82735e]">
                      Your personalised reading will be delivered as a PDF guide
                      along with an audio recording directly to your email.
                    </p>
                  </div>
                </div>
              </div>

              {/* Selected Reading Pill */}
              <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-[#e5d5b8] bg-white/60 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#ad9164]">
                    Selected Reading
                  </p>
                  <p className="mt-0.5 truncate font-serif text-lg text-[#4f3d26] sm:text-xl">
                    {!isLoaded
                      ? "Loading..."
                      : selectedReading
                        ? readingTitle
                        : "Invalid Reading Selected"}
                  </p>
                </div>
                <p className="shrink-0 font-serif text-2xl text-[#9e8051]">
                  ${price}
                </p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!selectedReading}
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#a9874e] via-[#8f6c39] to-[#a9874e] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-white shadow-[0_8px_24px_rgba(112,83,42,0.22)] transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Continue to Payment
                <ArrowRight size={15} />
              </button>
            </form>
          ) : (
            <div className="p-5 sm:p-10">
              <div className="mb-6 sm:mb-8">
                <p className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#ad9164]">
                  Step 02
                </p>
                <h2 className="mt-1.5 font-serif text-xl text-[#4f3d26] sm:text-2xl">
                  Review & Pay
                </h2>
                <p className="mt-1.5 text-xs text-[#8a7962] sm:text-sm">
                  Please confirm your details below before completing payment.
                </p>
              </div>

              {/* Order Summary */}
              <div className="rounded-2xl border border-[#dfc99f]/90 bg-[#f4ead8]/80 p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-[#ad9164]">
                  Booking Summary
                </p>

                <div className="mt-3.5 flex items-baseline justify-between gap-3">
                  <span className="font-serif text-lg text-[#4f3d26] sm:text-xl">
                    {readingTitle}
                  </span>
                  <span className="font-serif text-lg text-[#4f3d26] sm:text-xl">
                    ${price}
                  </span>
                </div>

                <div className="my-3.5 h-px bg-[#dfc99f]" />

                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#7d6e59]">Total Amount</span>
                  <span className="font-semibold text-[#5c4a32]">${price}</span>
                </div>
              </div>

              {/* Customer Details Review */}
              <div className="mt-5 rounded-2xl border border-[#e5d5b8] bg-white/60 p-5">
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#ad9164]">
                  Customer Details
                </p>

                <div className="mt-3 space-y-1.5 text-sm text-[#5c4a32]">
                  <p className="font-medium">{booking.name}</p>
                  <p className="text-xs text-[#7d6e59]">{booking.email}</p>
                  <p className="text-xs text-[#7d6e59]">{booking.phone}</p>
                </div>

                {booking.questions && (
                  <div className="mt-4 border-t border-[#e5d5b8] pt-3.5">
                    <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#ad9164]">
                      Questions Submitted
                    </p>
                    <p className="mt-1.5 whitespace-pre-wrap text-xs leading-relaxed text-[#7d6e59]">
                      {booking.questions}
                    </p>
                  </div>
                )}
              </div>

              {/* Payment Action Box */}
              <div className="mt-5 rounded-2xl border border-[#e3d0ad] bg-white p-5 text-center sm:p-6">
                <h3 className="font-serif text-lg text-[#4f3d26]">
                  Secure Payment
                </h3>
                <p className="mb-5 mt-1 text-xs leading-relaxed text-[#82735e]">
                  You will be redirected to Razorpay&apos;s secure checkout page
                  to complete your payment for{" "}
                  <span className="font-medium text-[#5c4a32]">
                    {readingTitle}
                  </span>
                  .
                </p>

                <a
                  href={selectedReading?.paymentUrl || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#a9874e] via-[#8f6c39] to-[#a9874e] px-6 py-4 text-[11px] font-medium uppercase tracking-[0.22em] text-white shadow-[0_8px_24px_rgba(112,83,42,0.22)] transition hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0"
                >
                  <Lock size={14} />
                  Pay ${price} Securely
                  <ArrowRight size={15} />
                </a>
              </div>

              {/* Security Footnote */}
              <div className="mt-5 flex items-center justify-center gap-2 text-[11px] text-[#96846a] sm:justify-start">
                <Lock size={13} className="text-[#a9874e]" />
                <span>Encrypted & processed securely by Razorpay.</span>
              </div>

              {/* Back Button */}
              <button
                type="button"
                onClick={handleBack}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-transparent py-2.5 text-xs font-medium text-[#8a7352] transition hover:border-[#e3d0ad] hover:bg-white/50 hover:text-[#5c4a32]"
              >
                <ArrowLeft size={14} />
                Back to Personal Details
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-[10px] tracking-[0.22em] text-[#a18d70]">
          ENIGMA TAROT · INTUITION · REFLECTION · CLARITY
        </footer>
      </div>
    </main>
  );
}
