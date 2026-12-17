"use client";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { FlowerGrid } from "@/components/shop/FlowerGrid";
import { useBouquet } from "@/hooks/useBouquet";

export default function ShopPage() {
  const router = useRouter();
  const { totalSelected, syncBouquetFromSelection, hydrated } = useBouquet();

  const handleCreateBouquet = () => {
    if (totalSelected === 0) return;
    syncBouquetFromSelection(false);
    router.push("/studio");
  };

  return (
    <div className="min-h-dvh flex flex-col bg-background">
      <Header showBag bagCount={hydrated ? totalSelected : 0} />

      <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 pb-28 pt-2">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="text-center mb-7 sm:mb-10"
        >
          <h1 className="font-serif text-3xl sm:text-4xl font-normal text-ink tracking-tight">
            Our Flowers
          </h1>
          <p className="font-sans text-xs sm:text-sm text-muted mt-1.5">
            Pick your favorites
          </p>
        </motion.div>

        <FlowerGrid />
      </main>

      {/* Sticky bottom CTA */}
      <div className="fixed bottom-0 inset-x-0 z-20 bg-gradient-to-t from-background via-background/95 to-transparent pt-6 pb-5 px-5">
        <div className="max-w-sm mx-auto">
          <button
            type="button"
            onClick={handleCreateBouquet}
            disabled={!hydrated || totalSelected === 0}
            className="w-full h-12 rounded-full bg-sage text-surface font-sans text-sm font-medium tracking-wide inline-flex items-center justify-center gap-2 hover:bg-sage/90 active:scale-[0.99] transition-all disabled:opacity-45 disabled:pointer-events-none shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sage"
          >
            <span>
              {totalSelected === 0
                ? "Select flowers to begin"
                : `Create Your Bouquet (${totalSelected})`}
            </span>
            {totalSelected > 0 && <ArrowRight size={16} strokeWidth={1.8} />}
          </button>
        </div>
      </div>
    </div>
  );
}