"use client";

export type ReadingMode = "daily" | "love" | "career" | "abundance";

const modes: { id: ReadingMode; label: string; shortLabel: string }[] = [
  { id: "daily", label: "Daily Guidance", shortLabel: "Daily" },
  { id: "love", label: "Love & Relationships", shortLabel: "Love" },
  { id: "career", label: "Career & Purpose", shortLabel: "Career" },
  { id: "abundance", label: "Money & Abundance", shortLabel: "Abundance" },
];

export default function ReadingModeToggle({ value, onChange }: { value: ReadingMode; onChange: (value: ReadingMode) => void }) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
      <div className="rounded-full border border-[#e6dac7] bg-[#f2ece1] p-1.5 shadow-[inset_0_1px_3px_rgba(91,69,39,0.05)]">
        <div className="grid grid-cols-4 gap-1">
          {modes.map((mode) => {
            const active = value === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => onChange(mode.id)}
                aria-pressed={active}
                className={`relative min-h-11 rounded-full px-2 text-[10px] font-medium tracking-[0.04em] transition-all duration-300 sm:px-4 sm:text-xs ${
                  active
                    ? "bg-[#9e8051] text-white shadow-[0_3px_10px_rgba(112,83,42,0.18)]"
                    : "text-[#89785e] hover:bg-[#eae0d0] hover:text-[#6e5738]"
                }`}
              >
                <span className="hidden sm:inline">{mode.label}</span>
                <span className="sm:hidden">{mode.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
