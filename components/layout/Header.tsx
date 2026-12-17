"use client";
import Link from "next/link";
import { Sprout, ShoppingBag, ArrowLeft } from "lucide-react";

interface HeaderProps {
  showBack?: boolean;
  onBack?: () => void;
  showBag?: boolean;
  bagCount?: number;
}

export function Header({
  showBack = false,
  onBack,
  showBag = false,
  bagCount = 0,
}: HeaderProps) {
  return (
    <header className="w-full flex items-center justify-between px-5 sm:px-8 py-4 sm:py-5">
      <div className="flex items-center gap-3">
        {showBack && (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="p-2 -ml-2 rounded-full text-ink hover:bg-ink/5 transition-colors focus-visible:outline-2 focus-visible:outline-sage"
          >
            <ArrowLeft size={18} strokeWidth={1.6} />
          </button>
        )}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-ink hover:opacity-80 transition-opacity"
        >
          <Sprout size={18} strokeWidth={1.6} className="text-sage" />
          <span className="font-sans text-sm tracking-wide font-medium">
            Little Bloom
          </span>
        </Link>
      </div>

      {showBag && (
        <div
          className="relative inline-flex items-center gap-1.5 text-ink"
          aria-label={`${bagCount} flowers selected`}
        >
          <ShoppingBag size={18} strokeWidth={1.6} />
          {bagCount > 0 && (
            <span className="text-xs font-sans font-medium text-muted">
              {bagCount}
            </span>
          )}
        </div>
      )}
    </header>
  );
}