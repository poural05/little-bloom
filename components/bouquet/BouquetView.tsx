import type { BouquetState } from "@/types";
import { FlowerIllustration } from "@/components/illustrations/flowers";
import { WrappingLayer } from "./WrappingLayer";

export function BouquetView({
  bouquet,
  className = "",
}: {
  bouquet: BouquetState;
  className?: string;
}) {
  const sorted = [...bouquet.flowers].sort((a, b) => a.zIndex - b.zIndex);

  return (
    <div
      className={[
        "relative w-full aspect-[10/11] overflow-hidden select-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <WrappingLayer style={bouquet.wrapping} part="back" />

      {sorted.map((flower) => (
        <div
          key={flower.id}
          className="absolute w-[30%] aspect-square -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            left: `${flower.x}%`,
            top: `${flower.y}%`,
            zIndex: flower.zIndex,
          }}
        >
          <div
            className="w-full h-full"
            style={{
              transform: `rotate(${flower.rotation}deg) scale(${flower.scale})`,
            }}
          >
            <FlowerIllustration
              id={flower.flowerId}
              className="w-full h-full translate-y-[12%]"
            />
          </div>
        </div>
      ))}

      <WrappingLayer style={bouquet.wrapping} part="front" />
    </div>
  );
}