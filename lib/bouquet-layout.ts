import type {
  BouquetFlower,
  BouquetState,
  FlowerId,
  WrappingStyle,
} from "@/types";
import { FLOWER_MAP } from "@/data/flowers";

/** Deterministic PRNG (mulberry32) so refresh keeps identical arrangement. */
function mulberry32(seed: number) {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

const LAYER_Z: Record<"back" | "mid" | "front", number> = {
  back: 10,
  mid: 30,
  front: 55,
};

/**
 * Normalized coordinates: 0..100, center of bouquet around (50, 55).
 * Y is vertical (lower = closer to stems).
 */
export function autoArrange(
  selection: Record<FlowerId, number>,
  wrapping: WrappingStyle = "classic",
): BouquetState {
  const grouped: Record<"back" | "mid" | "front", FlowerId[]> = {
    back: [],
    mid: [],
    front: [],
  };

  (Object.keys(selection) as FlowerId[]).forEach((id) => {
    const count = selection[id] ?? 0;
    const meta = FLOWER_MAP[id];
    if (!meta) return;
    for (let i = 0; i < count; i++) {
      grouped[meta.layer].push(id);
    }
  });

  const total = Object.values(grouped).reduce((n, arr) => n + arr.length, 0);
  const rand = mulberry32(total * 7919 + 42);
  const flowers: BouquetFlower[] = [];
  let instanceSeq = 1;

  (["back", "mid", "front"] as const).forEach((layerKey, layerIdx) => {
    const list = grouped[layerKey];
    const n = list.length;
    if (n === 0) return;

    // Spread across an upward fan arc (-155° to -25°)
    const startDeg = -155;
    const endDeg = -25;
    const zBase = LAYER_Z[layerKey];

    list.forEach((flowerId, i) => {
      const meta = FLOWER_MAP[flowerId];
      const t = n === 1 ? 0.5 : i / (n - 1);
      const angleDeg = startDeg + (endDeg - startDeg) * t + (rand() - 0.5) * 12;
      const angleRad = (angleDeg * Math.PI) / 180;

      // Radius from bouquet heart (50, 62) upward
      const baseRadius = 18 + layerIdx * 5;
      const radius = baseRadius + meta.stemReach * 14 + (rand() - 0.5) * 4;

      const cx = 50 + Math.cos(angleRad) * radius;
      const cy = 58 + Math.sin(angleRad) * radius * 0.78;

      // Clamp within safe editorial bounds
      const x = Math.max(16, Math.min(84, cx));
      const y = Math.max(14, Math.min(78, cy));

      const rotation = Math.round((rand() - 0.5) * 26);
      const scale =
        Math.round((0.88 + meta.headSize * 0.16 + rand() * 0.08) * 100) / 100;

      flowers.push({
        id: `${flowerId}-${instanceSeq++}`,
        flowerId,
        x: Math.round(x * 10) / 10,
        y: Math.round(y * 10) / 10,
        rotation,
        scale,
        zIndex: zBase + i,
      });
    });
  });

  // Sort by zIndex ascending so DOM paint order matches
  flowers.sort((a, b) => a.zIndex - b.zIndex);

  return {
    flowers,
    wrapping,
    version: 1,
  };
}