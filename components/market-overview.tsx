"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ArrowDown, ArrowUp } from "lucide-react";
import { useStocks } from "@/lib/stock-service";
import { useFutures } from "./contexts/future-context";
import { useRouter } from "next/navigation";

export function MarketOverview() {
  const [view, setView] = useState<"stocks" | "futures">("stocks");
  const [query, setQuery] = useState("");

  const router = useRouter();
  const { stocks, isLoading: loadingStocks, lastUpdated: stockUpdated } = useStocks();
  const { futures, isLoading: loadingFutures, lastUpdated: futuresUpdated } = useFutures();

  const isStocks = view === "stocks";
  const data = isStocks ? stocks : futures;
  const isLoading = isStocks ? loadingStocks : loadingFutures;
  const lastUpdated = isStocks ? stockUpdated : futuresUpdated;

  const filtered = query.trim()
    ? data.filter((item) =>
        item.symbol.toLowerCase().includes(query.toLowerCase()) ||
        item.symbol.replace(".NS", "").toLowerCase().includes(query.toLowerCase())
      )
    : data;

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <Button variant={isStocks ? "default" : "outline"} onClick={() => setView("stocks")}>Stocks</Button>
        <Button variant={!isStocks ? "default" : "outline"} onClick={() => setView("futures")}>Futures</Button>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={`Search ${view}...`}
          className="pl-10"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">Loading {view}...</div>
          ) : (
            <div className="divide-y">
              {filtered.map((item) => (
                <div
                  key={item.symbol}
                  className="p-4 hover:bg-muted cursor-pointer"
                  onClick={() => router.push(`/${view}/${item.symbol}`)}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{item.symbol.replace(".NS", "")}</div>
                      <div className="text-sm text-muted-foreground">{isStocks ? "NSE Stock" : "Future"}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">₹{item.price.toFixed(2)}</div>
                      <div className={`flex items-center text-sm ${item.change >= 0 ? "text-green-600" : "text-red-500"}`}>
                        {item.change >= 0 ? <ArrowUp className="h-4 w-4 mr-1" /> : <ArrowDown className="h-4 w-4 mr-1" />}
                        {Math.abs(item.change).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filtered.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No {view} found matching "{query}"
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="text-xs text-muted-foreground text-right">
        Last updated: {lastUpdated?.toLocaleString() ?? "Loading..."}
      </div>
    </div>
  );
}
