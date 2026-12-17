"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  RotateCcw,
  RotateCw,
  Trash2,
  Undo2,
  RefreshCw,
} from "lucide-react";
import { Header } from "@/components/layout/Header";
import { StudioCanvas } from "@/components/studio/StudioCanvas";
import { WrappingSelector } from "@/components/studio/WrappingSelector";
import { useBouquet } from "@/hooks/useBouquet";
import { FLOWER_MAP } from "@/data/flowers";

export default function StudioPage() {
  const router = useRouter();
  const {
    hydrated,
    bouquet,
    selection,
    totalSelected,
    syncBouquetFromSelection,
    updateFlowerPosition,
    rotateFlower,
    removeFlowerInstance,
    setWrapping,
    resetArrangement,
    undo,
    canUndo,
  } = useBouquet();

  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Ensure bouquet is populated if user navigated directly with selection
  useEffect(() => {
    if (hydrated && bouquet.flowers.length === 0 && totalSelected > 0) {
      syncBouquetFromSelection(true);
    }
  }, [hydrated, bouquet.flowers.length, totalSelected, syncBouquetFromSelection]);

  const selectedFlower = selectedId
    ? bouquet.flowers.find((f) => f.id === selectedId) ?? null
    : null;

  const handleRemoveSelected = () => {
    if (!selectedId) return;
    removeFlowerInstance(selectedId);
    setSelectedId(null);
  };

  const handleReset = () => {
    resetArrangement();
    setSelectedId(null);
  };

  const handlePreview = () => {
    if (bouquet.flowers.length === 0) return;
    router.push("/result");
  };

  const hasFlowers = hydrated && bouquet.flowers.length > 0;

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <Header showBack onBack={() => router.push("/shop")} />

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-28">
        {/* Studio top controls */}
        <div className="flex items-center justify-between mb-2 sm:mb-4">
          <span className="font-sans text-xs tracking-[0.18em] uppercase text-muted">
            Composition Studio
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={undo}
              disabled={!canUndo || !hasFlowers}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full font-sans text-xs text-ink hover:bg-ink/5 transition-colors disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-sage"
            >
              <Undo2 size={14} strokeWidth={1.7} />
              <span>Undo</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              disabled={!hasFlowers}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full font-sans text-xs text-ink hover:bg-ink/5 transition-colors disabled:opacity-35 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-sage"
            >
              <RefreshCw size={14} strokeWidth={1.7} />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {!hydrated ? (
          <div className="min-h-[50vh] flex items-center justify-center">
            <span className="font-sans text-sm text-muted">Loading studio…</span>
          </div>
        ) : bouquet.flowers.length === 0 ? (
          <div className="min-h-[55vh] flex flex-col items-center justify-center text-center gap-4">
            <h1 className="font-serif text-3xl text-ink">
              Your bouquet is empty
            </h1>
            <p className="font-sans text-sm text-muted max-w-xs">
              Pick a few flowers from the shop to begin arranging your little
              bouquet.
            </p>
            <button
              type="button"
              onClick={() => router.push("/shop")}
              className="h-11 px-6 rounded-full bg-sage text-surface font-sans text-sm font-medium inline-flex items-center gap-2 hover:bg-sage/90 transition-colors"
            >
              <span>Go to the Shop</span>
              <ArrowRight size={15} strokeWidth={1.8} />
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_200px] gap-5 lg:gap-8 items-center">
            {/* Canvas + selected toolbar */}
            <div className="relative w-full flex flex-col items-center">
              <StudioCanvas
                bouquet={bouquet}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onMoveFlower={updateFlowerPosition}
              />

              {/* Selected flower micro-toolbar */}
              <AnimatePresence>
                {selectedFlower && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    className="absolute bottom-2 left-1/2 -translate-x-1/2 z-[130] inline-flex items-center gap-1 rounded-full bg-surface/95 border border-border shadow-sm px-2 py-1"
                  >
                    <span className="font-sans text-xs text-muted px-2 pr-1 border-r border-border hidden sm:inline">
                      {FLOWER_MAP[selectedFlower.flowerId]?.name}
                    </span>
                    <button
                      type="button"
                      onClick={() => rotateFlower(selectedFlower.id, -12)}
                      aria-label="Rotate left"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-full text-ink hover:bg-ink/5 transition-colors focus-visible:outline-2 focus-visible:outline-sage"
                    >
                      <RotateCcw size={14} strokeWidth={1.8} />
                    </button>
                    <button
                      type="button"
                      onClick={() => rotateFlower(selectedFlower.id, 12)}
                      aria-label="Rotate right"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-full text-ink hover:bg-ink/5 transition-colors focus-visible:outline-2 focus-visible:outline-sage"
                    >
                      <RotateCw size={14} strokeWidth={1.8} />
                    </button>
                    <button
                      type="button"
                      onClick={handleRemoveSelected}
                      aria-label="Remove flower"
                      className="w-8 h-8 inline-flex items-center justify-center rounded-full text-ink hover:bg-red-50 hover:text-red-600 transition-colors focus-visible:outline-2 focus-visible:outline-sage"
                    >
                      <Trash2 size={14} strokeWidth={1.8} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wrapping selector (right column on desktop, below canvas on mobile) */}
            <aside className="w-full max-w-[360px] lg:max-w-none mx-auto lg:mx-0">
              <WrappingSelector
                current={bouquet.wrapping}
                onChange={(style) => setWrapping(style)}
              />
            </aside>
          </div>
        )}
      </main>

      {/* Sticky bottom CTA */}
      {hasFlowers && (
        <div className="fixed bottom-0 inset-x-0 z-30 bg-gradient-to-t from-background via-background/95 to-transparent pt-6 pb-5 px-5">
          <div className="max-w-sm mx-auto">
            <button
              type="button"
              onClick={handlePreview}
              className="w-full h-12 rounded-full bg-sage text-surface font-sans text-sm font-medium tracking-wide inline-flex items-center justify-center gap-2 hover:bg-sage/90 active:scale-[0.99] transition-all shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
            >
              <span>Preview Bouquet</span>
              <ArrowRight size={16} strokeWidth={1.8} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}