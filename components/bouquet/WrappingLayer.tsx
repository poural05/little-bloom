import type { WrappingStyle } from "@/types";
import { WrappingIllustration } from "@/components/illustrations/wrapping";

export function WrappingLayer({
  style,
  part,
  className = "",
}: {
  style: WrappingStyle;
  part: "back" | "front";
  className?: string;
}) {
  return (
    <div
      className={[
        "absolute inset-0 pointer-events-none select-none",
        part === "back" ? "z-0" : "z-[120]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    >
      <WrappingIllustration style={style} part={part} className="w-full h-full" />
    </div>
  );
}