import type { FlowerId, FlowerMeta } from "@/types";

export const FLOWERS: FlowerMeta[] = [
  {
    id: "daisy",
    name: "Daisy",
    description: "Pure and cheerful",
    layer: "mid",
    stemReach: 0.7,
    headSize: 0.55,
    accent: "#F4E7B2",
  },
  {
    id: "tulip",
    name: "Tulip",
    description: "Elegant and soft",
    layer: "back",
    stemReach: 0.9,
    headSize: 0.55,
    accent: "#E89A9A",
  },
  {
    id: "lily",
    name: "Lily",
    description: "Graceful and calm",
    layer: "back",
    stemReach: 0.95,
    headSize: 0.9,
    accent: "#F3E9C9",
  },
  {
    id: "rose",
    name: "Rose",
    description: "Timeless beauty",
    layer: "mid",
    stemReach: 0.75,
    headSize: 0.7,
    accent: "#E58E9C",
  },
  {
    id: "peony",
    name: "Peony",
    description: "Full of charm",
    layer: "mid",
    stemReach: 0.65,
    headSize: 0.95,
    accent: "#F4C7C7",
  },
  {
    id: "baby-breath",
    name: "Baby's Breath",
    description: "Delicate and airy",
    layer: "front",
    stemReach: 0.55,
    headSize: 0.3,
    accent: "#F7F4EA",
  },
];

export const FLOWER_MAP: Record<FlowerId, FlowerMeta> = FLOWERS.reduce(
  (acc, f) => ({ ...acc, [f.id]: f }),
  {} as Record<FlowerId, FlowerMeta>,
);

export const FLOWER_IDS: FlowerId[] = FLOWERS.map((f) => f.id);