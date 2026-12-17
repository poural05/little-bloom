"use client";
import { FLOWERS } from "@/data/flowers";
import { useBouquet } from "@/hooks/useBouquet";
import { FlowerCard } from "./FlowerCard";

export function FlowerGrid() {
  const { selection, increment, decrement } = useBouquet();

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-5">
      {FLOWERS.map((flower) => (
        <FlowerCard
          key={flower.id}
          flower={flower}
          quantity={selection[flower.id] ?? 0}
          onIncrement={() => increment(flower.id)}
          onDecrement={() => decrement(flower.id)}
        />
      ))}
    </div>
  );
}