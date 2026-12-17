"use client";
import type { BouquetState, WrappingStyle } from "@/types";
import { Check } from "lucide-react";
import { BouquetView } from "@/components/bouquet/BouquetView";

const OPTIONS: { id: WrappingStyle; label: string }[] = [
  { id: "classic", label: "Classic" },
  { id: "natural", label: "Natural" },
  { id: "soft", label: "Soft" },
];

const SAMPLE_BOUQUET: BouquetState = {
  version: 1,
  wrapping: "classic",
  flowers: [
    {
      id: "sample-1",
      flowerId: "rose",
      x: 48,
      y: 40,
      rotation: -6,
      scale: 1.25,
      zIndex: 30,
    },
    {
      id: "sample-2",
      flowerId: "daisy",
      x: 63,
      y: 44,
      rotation: 8,
      scale: 1.2,
      zIndex: 31,
    },
    {
      id: "sample-3",
      flowerId: "baby-breath",
      x: 38,
      y: 46,
      rotation: -12,
      scale: 1.2,
      zIndex: 32,
    },
  ],
};

interface WrappingSelectorProps {
  current: WrappingStyle;
  onChange: (style: WrappingStyle) => void;
}

export function WrappingSelector({ current, onChange }: WrappingSelectorProps) {
  return (
    <div className="w-full">
      <h3 className="font-serif text-lg text-ink mb-3 text-center lg:text-left">
        Wrapping Style
      </h3>
      <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 sm:gap-3">
        {OPTIONS.map((opt) => {
          const active = current === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange(opt.id)}
              aria-pressed={active}
              className={[
                "relative flex flex-col items-center rounded-xl p-2 sm:p-2.5 transition-all duration-200 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage",
                active
                  ? "border border-sage bg-surface shadow-[0_2px_10px_rgba(169,185,157,0.16)]"
                  : "border border-border bg-background/60 hover:border-beige",
              ].join(" ")}
            >
              {active && (
                <span className="absolute top-1.5 right-1.5 w-5 h-5 rounded-full bg-sage text-surface inline-flex items-center justify-center">
                  <Check size={12} strokeWidth={2.4} />
                </span>
              )}
              <div className="w-14 h-16 sm:w-16 sm:h-[72px] flex items-center justify-center mb-1">
                <BouquetView
                  bouquet={{ ...SAMPLE_BOUQUET, wrapping: opt.id }}
                  className="w-full h-full"
                />
              </div>
              <span className="font-sans text-[11px] sm:text-xs font-medium text-ink leading-none">
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}