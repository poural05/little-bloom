"use client";
import { useRef } from "react";
import type { BouquetState } from "@/types";
import { WrappingLayer } from "@/components/bouquet/WrappingLayer";
import { DraggableFlower } from "./DraggableFlower";

interface StudioCanvasProps {
  bouquet: BouquetState;
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onMoveFlower: (id: string, x: number, y: number) => void;
}

export function StudioCanvas({
  bouquet,
  selectedId,
  onSelect,
  onMoveFlower,
}: StudioCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sorted = [...bouquet.flowers].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[440px] mx-auto aspect-[10/11] select-none touch-none"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) {
          onSelect(null);
        }
      }}
    >
      {/* Subtle backdrop halo */}
      <div
        className="absolute inset-[8%] rounded-full bg-beige/20 pointer-events-none"
        aria-hidden="true"
      />

      <WrappingLayer style={bouquet.wrapping} part="back" />

      {sorted.map((flower) => (
        <DraggableFlower
          key={flower.id}
          flower={flower}
          containerRef={containerRef}
          selected={selectedId === flower.id}
          onSelect={onSelect}
          onMoveEnd={onMoveFlower}
        />
      ))}

      <WrappingLayer style={bouquet.wrapping} part="front" />
    </div>
  );
}