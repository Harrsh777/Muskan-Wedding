"use client";

import { createContext, useContext, type ReactNode } from "react";
import { brideWedding, wedding, type WeddingConfig } from "@/config/wedding";

export type WeddingSide = "bride" | "groom";

const WeddingContext = createContext<WeddingConfig>(wedding);

export function WeddingProvider({ side, children }: { side?: WeddingSide; children: ReactNode }) {
  const config = side === "bride" ? brideWedding : wedding;
  return <WeddingContext.Provider value={config}>{children}</WeddingContext.Provider>;
}

export function useWedding(): WeddingConfig {
  return useContext(WeddingContext);
}
