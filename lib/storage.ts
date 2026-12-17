import type { BloomStore, FlowerId } from "@/types";
import { FLOWER_IDS } from "@/data/flowers";

export const STORAGE_KEY = "little-bloom:v1";

export const EMPTY_STORE: BloomStore = {
  version: 1,
  selection: FLOWER_IDS.reduce(
    (acc, id) => ({ ...acc, [id]: 0 }),
    {} as Record<FlowerId, number>,
  ),
  bouquet: {
    flowers: [],
    wrapping: "classic",
    version: 1,
  },
};

export function isBloomStore(raw: unknown): raw is BloomStore {
  if (!raw || typeof raw !== "object") return false;
  const obj = raw as Record<string, unknown>;
  if (obj.version !== 1) return false;

  if (!obj.selection || typeof obj.selection !== "object") return false;
  const sel = obj.selection as Record<string, unknown>;
  for (const id of FLOWER_IDS) {
    if (typeof sel[id] !== "number") return false;
  }

  if (!obj.bouquet || typeof obj.bouquet !== "object") return false;
  const bq = obj.bouquet as Record<string, unknown>;
  if (!Array.isArray(bq.flowers)) return false;
  if (
    bq.wrapping !== "classic" &&
    bq.wrapping !== "natural" &&
    bq.wrapping !== "soft"
  ) {
    return false;
  }

  return true;
}