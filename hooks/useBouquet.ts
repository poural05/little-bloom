"use client";

import { useContext } from "react";
import { BouquetContext, type BouquetContextValue } from "@/components/providers/BouquetProvider";

export function useBouquet(): BouquetContextValue {
  const ctx = useContext(BouquetContext);
  if (!ctx) {
    throw new Error("useBouquet must be used within <BouquetProvider>");
  }
  return ctx;
}