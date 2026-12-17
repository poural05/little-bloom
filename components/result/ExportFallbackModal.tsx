"use client";

import { X } from "lucide-react";

interface ExportFallbackModalProps {
  dataUrl: string | null;
  onClose: () => void;
}

export function ExportFallbackModal({
  dataUrl,
  onClose,
}: ExportFallbackModalProps) {
  if (!dataUrl) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-[2px] flex items-center justify-center p-5"
      role="dialog"
      aria-modal="true"
      aria-label="Save your bouquet image"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-2xl bg-surface border border-border p-5 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 w-8 h-8 inline-flex items-center justify-center rounded-full text-ink hover:bg-ink/5 transition-colors"
        >
          <X size={16} strokeWidth={1.8} />
        </button>

        <h2 className="font-serif text-xl text-ink text-center mb-2">
          Your little bouquet
        </h2>
        <p className="font-sans text-xs text-muted text-center mb-4 leading-relaxed">
          Long-press (or right-click) the image below and choose{" "}
          <span className="text-ink">Save Image</span>.
        </p>

        <div className="rounded-xl overflow-hidden border border-border bg-background">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={dataUrl}
            alt="Your Little Bloom bouquet"
            className="w-full h-auto block select-auto"
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full h-11 rounded-full bg-sage text-surface font-sans text-sm font-medium hover:bg-sage/90 transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}