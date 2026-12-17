"use client";
import { motion } from "framer-motion";
import type { FlowerMeta } from "@/types";
import { FlowerIllustration } from "@/components/illustrations/flowers";
import { QuantityControl } from "./QuantityControl";

interface FlowerCardProps {
  flower: FlowerMeta;
  quantity: number;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function FlowerCard({
  flower,
  quantity,
  onIncrement,
  onDecrement,
}: FlowerCardProps) {
  const isSelected = quantity > 0;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className={[
        "flex flex-col items-center text-center rounded-2xl px-3 py-5 sm:py-6 transition-colors duration-300",
        isSelected
          ? "bg-surface border border-sage/60 shadow-[0_2px_14px_rgba(169,185,157,0.14)]"
          : "bg-background/60 border border-border/80 hover:border-beige",
      ].join(" ")}
    >
      <div className="w-28 h-28 sm:w-32 sm:h-32 mb-2 flex items-center justify-center">
        <FlowerIllustration
          id={flower.id}
          className="w-full h-full drop-shadow-[0_4px_8px_rgba(52,56,50,0.04)]"
        />
      </div>

      <h3 className="font-serif text-lg sm:text-xl text-ink leading-tight">
        {flower.name}
      </h3>
      <p className="font-sans text-[11px] sm:text-xs text-muted mt-0.5 mb-4">
        {flower.description}
      </p>

      <QuantityControl
        quantity={quantity}
        name={flower.name}
        onIncrement={onIncrement}
        onDecrement={onDecrement}
      />
    </motion.article>
  );
}