"use client";

import { useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { BouquetView } from "@/components/bouquet/BouquetView";
import { ResultActions } from "@/components/result/ResultActions";
import { useBouquet } from "@/hooks/useBouquet";

export default function ResultPage() {
  const router = useRouter();
  const { hydrated, bouquet } = useBouquet();
  const exportRef = useRef<HTMLDivElement>(null);

  const hasBouquet = hydrated && bouquet.flowers.length > 0;

  const handleGoToShop = useCallback(() => {
    router.push("/shop");
  }, [router]);

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <Header showBack onBack={() => router.push("/studio")} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 pb-12 flex items-center">
        {!hydrated ? (
          <div className="w-full min-h-[50vh] flex items-center justify-center">
            <span className="font-sans text-sm text-muted">Preparing…</span>
          </div>
        ) : !hasBouquet ? (
          <div className="w-full flex flex-col items-center justify-center text-center gap-4 py-16">
            <h1 className="font-serif text-3xl sm:text-4xl text-ink">
              Nothing to wrap yet
            </h1>
            <p className="font-sans text-sm text-muted max-w-xs">
              Pick a few blooms from the shop, arrange them in the studio, and
              your finished bouquet will appear here.
            </p>
            <button
              type="button"
              onClick={handleGoToShop}
              className="h-11 px-6 rounded-full bg-sage text-surface font-sans text-sm font-medium inline-flex items-center gap-2 hover:bg-sage/90 transition-colors"
            >
              <span>Go to the Shop</span>
              <ArrowRight size={15} strokeWidth={1.8} />
            </button>
          </div>
        ) : (
          <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-center">
            {/* Exportable Bouquet Frame — no text/buttons inside */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="w-full flex justify-center order-1"
            >
              <div
                ref={exportRef}
                className="relative w-full max-w-[420px] sm:max-w-[460px] aspect-[10/11] bg-background overflow-hidden rounded-[2rem]"
              >
                {/* Soft editorial halo (part of exported image background) */}
                <div
                  className="absolute inset-[7%] rounded-full bg-beige/30"
                  aria-hidden="true"
                />

                {/* Tiny editorial sparkles (matches reference Stage 4) */}
                <svg
                  viewBox="0 0 400 440"
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  aria-hidden="true"
                >
                  <g fill="#D9CFB8" opacity="0.85">
                    <path d="M62 92 l2.2 5.4 5.4 2.2 -5.4 2.2 -2.2 5.4 -2.2 -5.4 -5.4 -2.2 5.4 -2.2 z" />
                    <path d="M338 148 l1.8 4.2 4.2 1.8 -4.2 1.8 -1.8 4.2 -1.8 -4.2 -4.2 -1.8 4.2 -1.8 z" />
                    <path d="M316 356 l1.5 3.6 3.6 1.5 -3.6 1.5 -1.5 3.6 -1.5 -3.6 -3.6 -1.5 3.6 -1.5 z" />
                  </g>
                  {/* Subtle botanical leaf motif top-right */}
                  <g transform="translate(332 74) rotate(24)" opacity="0.55">
                    <path
                      d="M0 0 C 10 -12, 22 -12, 30 0 C 22 12, 10 12, 0 0 Z"
                      fill="#C7D2BC"
                    />
                    <path
                      d="M0 0 C 10 -12, 22 -12, 30 0"
                      fill="none"
                      stroke="#9FB091"
                      strokeWidth="1"
                    />
                  </g>
                  {/* Subtle botanical leaf motif bottom-left */}
                  <g transform="translate(52 352) rotate(-30)" opacity="0.5">
                    <path
                      d="M0 0 C 9 -10, 20 -10, 27 0 C 20 10, 9 10, 0 0 Z"
                      fill="#C7D2BC"
                    />
                    <path
                      d="M0 0 C 9 -10, 20 -10, 27 0"
                      fill="none"
                      stroke="#9FB091"
                      strokeWidth="1"
                    />
                  </g>
                </svg>

                {/* Bouquet itself */}
                <div className="relative w-full h-full p-2">
                  <BouquetView bouquet={bouquet} className="w-full h-full" />
                </div>
              </div>
            </motion.div>

            {/* Editorial copy + actions */}
            <motion.section
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              className="order-2 flex flex-col items-center md:items-start text-center md:text-left"
            >
              <h1 className="font-serif text-4xl sm:text-5xl font-light leading-[1.12] text-ink tracking-tight">
                Your little
                <br />
                bouquet is ready.
              </h1>

              {/* Heart divider (matches reference) */}
              <div className="mt-5 mb-7 flex items-center gap-3 w-44" aria-hidden="true">
                <span className="h-px flex-1 bg-beige" />
                <Heart
                  size={16}
                  strokeWidth={1.5}
                  className="text-muted fill-transparent"
                />
                <span className="h-px flex-1 bg-beige" />
              </div>

              <p className="font-sans text-sm text-muted max-w-xs mb-7 leading-relaxed">
                Save a clean keepsake of your arrangement, or start a new
                bouquet whenever you like.
              </p>

              <ResultActions exportRef={exportRef} />
            </motion.section>
          </div>
        )}
      </main>
    </div>
  );
}