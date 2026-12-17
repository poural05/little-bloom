"use client";
import { Minus, Plus } from "lucide-react";

interface QuantityControlProps {
  quantity: number;
  name: string;
  onIncrement: () => void;
  onDecrement: () => void;
}

export function QuantityControl({
  quantity,
  name,
  onIncrement,
  onDecrement,
}: QuantityControlProps) {
  return (
    <div
      className="inline-flex items-center justify-between w-full max-w-[132px] mx-auto h-9 rounded-full border border-border bg-background/70 px-1"
      role="group"
      aria-label={`Quantity for ${name}`}
    >
      <button
        type="button"
        onClick={onDecrement}
        disabled={quantity === 0}
        aria-label={`Remove one ${name}`}
        className="w-8 h-8 inline-flex items-center justify-center rounded-full text-ink hover:bg-surface transition-colors disabled:opacity-30 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-sage"
      >
        <Minus size={13} strokeWidth={1.8} />
      </button>

      <span
        className="font-sans text-sm tabular-nums text-ink select-none min-w-[20px] text-center"
        aria-live="polite"
      >
        {quantity}
      </span>

      <button
        type="button"
        onClick={onIncrement}
        aria-label={`Add one ${name}`}
        className="w-8 h-8 inline-flex items-center justify-center rounded-full text-ink hover:bg-surface transition-colors focus-visible:outline-2 focus-visible:outline-sage"
      >
        <Plus size={13} strokeWidth={1.8} />
      </button>
    </div>
  );
}