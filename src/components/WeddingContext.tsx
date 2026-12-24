"use client";

import { createContext, useContext, type ReactNode } from "react";
import { brideWedding, wedding, type WeddingConfig } from "@/config/wedding";

export type WeddingSide = "bride" | "groom";

const WeddingContext = createContext<WeddingConfig>(wedding);
const WeddingSideContext = createContext<WeddingSide>("bride");

export function WeddingProvider({ side, children }: { side?: WeddingSide; children: ReactNode }) {
  const resolvedSide: WeddingSide = side === "groom" ? "groom" : "bride";
  const config = resolvedSide === "groom" ? wedding : brideWedding;
  return (
    <WeddingSideContext.Provider value={resolvedSide}>
      <WeddingContext.Provider value={config}>{children}</WeddingContext.Provider>
    </WeddingSideContext.Provider>
  );
}

export function useWedding(): WeddingConfig {
  return useContext(WeddingContext);
}

export function useWeddingSide(): WeddingSide {
  return useContext(WeddingSideContext);
}
