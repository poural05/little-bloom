import type { WrappingStyle } from "@/types";
import { Classic } from "./Classic";
import { Natural } from "./Natural";
import { Soft } from "./Soft";

export function WrappingIllustration({
  style,
  part,
  className,
}: {
  style: WrappingStyle;
  part: "back" | "front";
  className?: string;
}) {
  if (style === "classic") {
    return <Classic part={part} className={className} />;
  }
  if (style === "natural") {
    return <Natural part={part} className={className} />;
  }
  return <Soft part={part} className={className} />;
}