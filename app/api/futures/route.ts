import { NextResponse } from "next/server";
import yahooFinance from "yahoo-finance2";

const FUTURES_SYMBOLS = [
  "NIFTY.NS",
  "BANKNIFTY.NS",
  "RELIANCE.NS",
  "HDFCBANK.NS",
  "ICICIBANK.NS",
  "GOLD=F",
  "SI=F",
  "NQ=F",
  "ES=F",
  "CL=F"
];

export async function GET() {
  console.log("🔁 /api/futures hit");

  try {
    const quotes = [];

    for (const symbol of FUTURES_SYMBOLS) {
      try {
        console.log(`Fetching ${symbol}`);
        const quote = await yahooFinance.quote(symbol);
        quotes.push({
          symbol,
          price: quote.regularMarketPrice ?? 0,
          change: quote.regularMarketChangePercent ?? 0,
          volume: quote.regularMarketVolume ?? 0,
        });
      } catch (innerError) {
        console.error(`❌ Failed to fetch ${symbol}:`, innerError);
      }
    }

    if (quotes.length === 0) {
      throw new Error("No quotes were successfully fetched.");
    }

    return NextResponse.json(quotes);
  } catch (error) {
    console.error("❌ Final failure in /api/futures:", error);
    return NextResponse.json({ error: "Server crashed in /api/futures" }, { status: 500 });
  }
}
