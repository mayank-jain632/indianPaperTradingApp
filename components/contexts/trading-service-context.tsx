"use client";

import { createContext, useContext, useMemo } from "react";
import { TradingService } from "@/lib/trading-service";

const TradingServiceContext = createContext<TradingService | null>(null);

export function TradingServiceProvider({
  userId,
  children,
}: {
  userId: string;
  children: React.ReactNode;
}) {
  // memoize so the same instance is used throughout app lifecycle
  const tradingService = useMemo(() => new TradingService(userId), [userId]);

  return (
    <TradingServiceContext.Provider value={tradingService}>
      {children}
    </TradingServiceContext.Provider>
  );
}

export function useTradingService(): TradingService {
  const context = useContext(TradingServiceContext);
  if (!context) {
    throw new Error("useTradingService must be used within a TradingServiceProvider");
  }
  return context;
}
