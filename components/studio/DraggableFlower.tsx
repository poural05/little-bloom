"use client";
import { useRef } from "react";
import { motion, useMotionValue } from "framer-motion";
import type { BouquetFlower } from "@/types";
import { FlowerIllustration } from "@/components/illustrations/flowers";

interface DraggableFlowerProps {
  flower: BouquetFlower;
  containerRef: React.RefObject<HTMLDivElement | null>;
  selected: boolean;
  onSelect: (id: string) => void;
  onMoveEnd: (id: string, x: number, y: number) => void;
}

function clamp(v: number, min: number, max: number) {
  return Math.min(max, Math.max(min, v));
}

export function DraggableFlower({
  flower,
  containerRef,
  selected,
  onSelect,
  onMoveEnd,
}: DraggableFlowerProps) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const draggingRef = useRef(false);

  return (
    <div
      className="absolute w-[30%] aspect-square -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${flower.x}%`,
        top: `${flower.y}%`,
        zIndex: selected ? 95 : flower.zIndex,
      }}
    >
      <motion.div
        drag
        dragConstraints={containerRef}
        dragMomentum={false}
        dragElastic={0}
        style={{
          x: mx,
          y: my,
          rotate: flower.rotation,
          scale: flower.scale,
          touchAction: "none",
          width: "100%",
          height: "100%",
        }}
        whileDrag={{ scale: flower.scale * 1.04 }}
        onPointerDown={() => {
          draggingRef.current = false;
          onSelect(flower.id);
        }}
        onDragStart={() => {
          draggingRef.current = true;
          onSelect(flower.id);
        }}
        onDragEnd={() => {
          const rect = containerRef.current?.getBoundingClientRect();
          if (!rect) return;
          const dx = mx.get();
          const dy = my.get();
          mx.set(0);
          my.set(0);
          if (Math.abs(dx) > 1.5 || Math.abs(dy) > 1.5) {
            const nextX = clamp(flower.x + (dx / rect.width) * 100, 12, 88);
            const nextY = clamp(flower.y + (dy / rect.height) * 100, 14, 84);
            onMoveEnd(
              flower.id,
              Math.round(nextX * 10) / 10,
              Math.round(nextY * 10) / 10,
            );
          }
        }}
        className="cursor-grab active:cursor-grabbing select-none w-full h-full"
      >
        <FlowerIllustration
          id={flower.flowerId}
          className="w-full h-full pointer-events-none translate-y-[12%]"
        />
      </motion.div>

      {selected && (
        <div
          className="absolute left-1/2 top-1/2 w-[56%] h-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-sage pointer-events-none"
          aria-hidden="true"
        />
      )}
    </div>
  );
}