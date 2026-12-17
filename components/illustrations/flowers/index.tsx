import type { FlowerId } from "@/types";
import { Daisy } from "./Daisy";
import { Tulip } from "./Tulip";
import { Lily } from "./Lily";
import { Rose } from "./Rose";
import { Peony } from "./Peony";
import { BabyBreath } from "./BabyBreath";

const MAP = {
  daisy: Daisy,
  tulip: Tulip,
  lily: Lily,
  rose: Rose,
  peony: Peony,
  "baby-breath": BabyBreath,
} as const;

export function FlowerIllustration({
  id,
  className,
}: {
  id: FlowerId;
  className?: string;
}) {
  const Comp = MAP[id];
  return <Comp className={className} />;
}