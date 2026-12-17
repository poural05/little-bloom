"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import type {
  BloomStore,
  BouquetState,
  FlowerId,
  WrappingStyle,
} from "@/types";
import { FLOWER_IDS } from "@/data/flowers";
import { EMPTY_STORE, isBloomStore, STORAGE_KEY } from "@/lib/storage";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useHydrated } from "@/hooks/useHydrated";
import { autoArrange } from "@/lib/bouquet-layout";

interface HistoryEntry {
  bouquet: BouquetState;
  selection: Record<FlowerId, number>;
}

export interface BouquetContextValue {
  hydrated: boolean;
  selection: Record<FlowerId, number>;
  bouquet: BouquetState;
  totalSelected: number;
  increment: (flowerId: FlowerId) => void;
  decrement: (flowerId: FlowerId) => void;
  clearFlower: (flowerId: FlowerId) => void;
  syncBouquetFromSelection: (force?: boolean) => void;
  updateBouquet: (updater: (prev: BouquetState) => BouquetState) => void;
  updateFlowerPosition: (id: string, x: number, y: number) => void;
  rotateFlower: (id: string, deltaDeg: number) => void;
  removeFlowerInstance: (id: string) => void;
  setWrapping: (wrapping: WrappingStyle) => void;
  resetArrangement: () => void;
  resetBouquet: () => void;
  undo: () => void;
  canUndo: boolean;
  resetAll: () => void;
}

export const BouquetContext = createContext<BouquetContextValue | null>(null);

export function BouquetProvider({ children }: { children: ReactNode }) {
  const hydratedFlag = useHydrated();
  const [store, setStore, loaded] = useLocalStorage<BloomStore>(
    STORAGE_KEY,
    EMPTY_STORE,
    isBloomStore,
  );

  const hydrated = hydratedFlag && loaded;
  const selection = hydrated ? store.selection : EMPTY_STORE.selection;
  const bouquet = hydrated ? store.bouquet : EMPTY_STORE.bouquet;

  const latestBouquetRef = useRef<BouquetState>(bouquet);
  const latestSelectionRef = useRef<Record<FlowerId, number>>(selection);
  const historyRef = useRef<HistoryEntry[]>([]);
  const [canUndo, setCanUndo] = useState(false);

  useEffect(() => {
    latestBouquetRef.current = bouquet;
  }, [bouquet]);

  useEffect(() => {
    latestSelectionRef.current = selection;
  }, [selection]);

  const totalSelected = useMemo(
    () => FLOWER_IDS.reduce((sum, id) => sum + (selection[id] ?? 0), 0),
    [selection],
  );

  const commitBouquet = useCallback(
    (
      nextBouquet: BouquetState,
      options?: {
        selectionPatch?: Partial<Record<FlowerId, number>>;
        recordHistory?: boolean;
      },
    ) => {
      const recordHistory = options?.recordHistory !== false;
      if (recordHistory) {
        historyRef.current = [
          ...historyRef.current.slice(-24),
          {
            bouquet: latestBouquetRef.current,
            selection: { ...latestSelectionRef.current },
          },
        ];
        setCanUndo(true);
      }

      latestBouquetRef.current = nextBouquet;

      const nextSelection = options?.selectionPatch
        ? { ...latestSelectionRef.current, ...options.selectionPatch }
        : { ...latestSelectionRef.current };

      if (options?.selectionPatch) {
        latestSelectionRef.current = nextSelection;
      }

      setStore((prev) => ({
        ...prev,
        bouquet: nextBouquet,
        selection: nextSelection,
      }));
    },
    [setStore],
  );

  const increment = useCallback(
    (flowerId: FlowerId) => {
      setStore((prev) => ({
        ...prev,
        selection: {
          ...prev.selection,
          [flowerId]: Math.min(99, (prev.selection[flowerId] ?? 0) + 1),
        },
      }));
    },
    [setStore],
  );

  const decrement = useCallback(
    (flowerId: FlowerId) => {
      setStore((prev) => ({
        ...prev,
        selection: {
          ...prev.selection,
          [flowerId]: Math.max(0, (prev.selection[flowerId] ?? 0) - 1),
        },
      }));
    },
    [setStore],
  );

  const clearFlower = useCallback(
    (flowerId: FlowerId) => {
      setStore((prev) => ({
        ...prev,
        selection: { ...prev.selection, [flowerId]: 0 },
      }));
    },
    [setStore],
  );

  const syncBouquetFromSelection = useCallback(
    (force = false) => {
      const prevBouquet = latestBouquetRef.current;
      const prevSelection = latestSelectionRef.current;
      const shouldRebuild =
        force ||
        prevBouquet.flowers.length === 0 ||
        bouquetMatchesSelection(prevBouquet, prevSelection) === false;

      if (!shouldRebuild) return;

      const rebuilt = autoArrange(prevSelection, prevBouquet.wrapping);
      commitBouquet(rebuilt, { recordHistory: force });
    },
    [commitBouquet],
  );

  const updateBouquet = useCallback(
    (updater: (prev: BouquetState) => BouquetState) => {
      const next = updater(latestBouquetRef.current);
      commitBouquet(next, { recordHistory: true });
    },
    [commitBouquet],
  );

  const updateFlowerPosition = useCallback(
    (id: string, x: number, y: number) => {
      const cur = latestBouquetRef.current;
      const target = cur.flowers.find((f) => f.id === id);
      if (!target) return;
      if (Math.abs(target.x - x) < 0.05 && Math.abs(target.y - y) < 0.05) return;

      const flowers = cur.flowers.map((f) =>
        f.id === id ? { ...f, x, y } : f,
      );
      commitBouquet({ ...cur, flowers }, { recordHistory: true });
    },
    [commitBouquet],
  );

  const rotateFlower = useCallback(
    (id: string, deltaDeg: number) => {
      const cur = latestBouquetRef.current;
      const flowers = cur.flowers.map((f) =>
        f.id === id ? { ...f, rotation: f.rotation + deltaDeg } : f,
      );
      commitBouquet({ ...cur, flowers }, { recordHistory: true });
    },
    [commitBouquet],
  );

  const removeFlowerInstance = useCallback(
    (id: string) => {
      const cur = latestBouquetRef.current;
      const target = cur.flowers.find((f) => f.id === id);
      if (!target) return;

      const nextCount = Math.max(
        0,
        (latestSelectionRef.current[target.flowerId] ?? 1) - 1,
      );
      const flowers = cur.flowers.filter((f) => f.id !== id);

      commitBouquet(
        { ...cur, flowers },
        {
          recordHistory: true,
          selectionPatch: { [target.flowerId]: nextCount },
        },
      );
    },
    [commitBouquet],
  );

  const setWrapping = useCallback(
    (wrapping: WrappingStyle) => {
      const cur = latestBouquetRef.current;
      if (cur.wrapping === wrapping) return;
      commitBouquet({ ...cur, wrapping }, { recordHistory: true });
    },
    [commitBouquet],
  );

  const resetArrangement = useCallback(() => {
    const rebuilt = autoArrange(
      latestSelectionRef.current,
      latestBouquetRef.current.wrapping,
    );
    commitBouquet(rebuilt, { recordHistory: true });
  }, [commitBouquet]);

  const resetBouquet = useCallback(() => {
    commitBouquet(
      {
        flowers: [],
        wrapping: latestBouquetRef.current.wrapping,
        version: 1,
      },
      { recordHistory: true },
    );
  }, [commitBouquet]);

  const undo = useCallback(() => {
    const prev = historyRef.current[historyRef.current.length - 1];
    if (!prev) return;
    historyRef.current = historyRef.current.slice(0, -1);
    setCanUndo(historyRef.current.length > 0);
    latestBouquetRef.current = prev.bouquet;
    latestSelectionRef.current = prev.selection;
    setStore((prevStore) => ({
      ...prevStore,
      bouquet: prev.bouquet,
      selection: prev.selection,
    }));
  }, [setStore]);

  const resetAll = useCallback(() => {
    historyRef.current = [];
    setCanUndo(false);
    latestBouquetRef.current = {
      flowers: [],
      wrapping: "classic",
      version: 1,
    };
    latestSelectionRef.current = { ...EMPTY_STORE.selection };
    setStore({
      ...EMPTY_STORE,
      selection: { ...EMPTY_STORE.selection },
      bouquet: { flowers: [], wrapping: "classic", version: 1 },
    });
  }, [setStore]);

  const value = useMemo<BouquetContextValue>(
    () => ({
      hydrated,
      selection,
      bouquet,
      totalSelected,
      increment,
      decrement,
      clearFlower,
      syncBouquetFromSelection,
      updateBouquet,
      updateFlowerPosition,
      rotateFlower,
      removeFlowerInstance,
      setWrapping,
      resetArrangement,
      resetBouquet,
      undo,
      canUndo,
      resetAll,
    }),
    [
      hydrated,
      selection,
      bouquet,
      totalSelected,
      increment,
      decrement,
      clearFlower,
      syncBouquetFromSelection,
      updateBouquet,
      updateFlowerPosition,
      rotateFlower,
      removeFlowerInstance,
      setWrapping,
      resetArrangement,
      resetBouquet,
      undo,
      canUndo,
      resetAll,
    ],
  );

  return (
    <BouquetContext.Provider value={value}>
      {children}
    </BouquetContext.Provider>
  );
}

function bouquetMatchesSelection(
  bouquet: BouquetState,
  selection: Record<FlowerId, number>,
): boolean {
  const counts: Record<string, number> = {};
  for (const f of bouquet.flowers) {
    counts[f.flowerId] = (counts[f.flowerId] ?? 0) + 1;
  }
  for (const id of FLOWER_IDS) {
    if ((counts[id] ?? 0) !== (selection[id] ?? 0)) return false;
  }
  return true;
}