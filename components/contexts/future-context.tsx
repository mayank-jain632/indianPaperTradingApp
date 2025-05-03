"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import { fetchFuturesQuotes, FuturesQuote } from "@/lib/future-service";

interface FuturesContextType {
  futures: FuturesQuote[];
  lastUpdated: Date | null;
  isLoading: boolean;
  error: string | null;
  refreshFutures: () => Promise<void>;
}

const FuturesContext = createContext<FuturesContextType | null>(null);

export function useFutures() {
  const context = useContext(FuturesContext);
  if (!context) {
    throw new Error("useFutures must be used within a FuturesProvider");
  }
  return context;
}

export function FuturesProvider({ children }: { children: ReactNode }) {
  const [futures, setFutures] = useState<FuturesQuote[]>([]);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refreshFutures = async () => {
    setIsLoading(true);
    try {
      const data = await fetchFuturesQuotes();
      setFutures(data);
      setLastUpdated(new Date());
      setError(null);
    } catch {
      setError("Failed to fetch futures data");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshFutures();

    const interval = setInterval(refreshFutures, 15 * 60 * 1000); // every 15 min
    return () => clearInterval(interval);
  }, []);

  return (
    <FuturesContext.Provider
      value={{ futures, lastUpdated, isLoading, error, refreshFutures }}
    >
      {children}
    </FuturesContext.Provider>
  );
}
