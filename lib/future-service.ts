// lib/futures-service.ts

export interface FuturesQuote {
  symbol: string;
  price: number;
  change: number;
  volume: number;
  error?: any;
}

export async function fetchFuturesQuotes(): Promise<FuturesQuote[]> {
  try {
    const response = await fetch("/api/futures");
    if (!response.ok) throw new Error("Failed to fetch futures data");
    return await response.json();
  } catch (error) {
    console.error("Client error fetching futures:", error);
    return [];
  }
}
