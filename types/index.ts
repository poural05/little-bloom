export type FlowerId =
  | "daisy"
  | "tulip"
  | "lily"
  | "rose"
  | "peony"
  | "baby-breath";

export type WrappingStyle = "classic" | "natural" | "soft";

export type FlowerLayer = "back" | "mid" | "front";

export interface FlowerMeta {
  id: FlowerId;
  name: string;
  description: string;
  layer: FlowerLayer;
  stemReach: number;
  headSize: number;
  accent: string;
}

export interface BouquetFlower {
  id: string;
  flowerId: FlowerId;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  zIndex: number;
}

export interface BouquetState {
  flowers: BouquetFlower[];
  wrapping: WrappingStyle;
  version: 1;
}

export interface BloomStore {
  version: 1;
  selection: Record<FlowerId, number>;
  bouquet: BouquetState;
}