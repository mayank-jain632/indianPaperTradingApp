"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ArrowUp, ArrowDown } from "lucide-react";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStocks } from "@/lib/stock-service";
import { useFutures } from "./contexts/future-context";
import type { StockQuote } from "@/lib/stock-service";
import type { FuturesQuote } from "@/lib/future-service";

type ViewType = "stocks" | "futures";

export function StockFuturesToggleList() {
  const router = useRouter();
  const [view, setView] = useState<ViewType>("stocks");
  const [searchQuery, setSearchQuery] = useState("");

  const { stocks, isLoading: stocksLoading } = useStocks();
  const { futures, isLoading: futuresLoading } = useFutures();

  const [filteredStocks, setFilteredStocks] = useState<StockQuote[]>([]);
  const [filteredFutures, setFilteredFutures] = useState<FuturesQuote[]>([]);

  // Filter logic
  useEffect(() => {
    const query = searchQuery.toLowerCase();

    if (view === "stocks") {
      const filtered = query
        ? stocks.filter((s) =>
            s.symbol.toLowerCase().includes(query) ||
            s.symbol.replace(".NS", "").toLowerCase().includes(query)
          )
        : stocks;
      setFilteredStocks(filtered);
    } else {
      const filtered = query
        ? futures.filter((f) => f.symbol.toLowerCase().includes(query))
        : futures;
      setFilteredFutures(filtered);
    }
  }, [searchQuery, stocks, futures, view]);

  const isLoading = view === "stocks" ? stocksLoading : futuresLoading;

  const dataToRender = view === "stocks" ? filteredStocks : filteredFutures;

  return (
    <div className="space-y-4">
      {/* Toggle Buttons */}
      <div className="flex gap-2">
        <Button
          variant={view === "stocks" ? "default" : "outline"}
          onClick={() => setView("stocks")}
        >
          Stocks
        </Button>
        <Button
          variant={view === "futures" ? "default" : "outline"}
          onClick={() => setView("futures")}
        >
          Futures
        </Button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder={`Search ${view}...`}
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Data Card */}
      <Card>
        <CardContent className="p-0">
          {isLoading ? (
            <div className="text-center py-8 text-muted-foreground">
              Loading {view}...
            </div>
          ) : (
            
            <div className="divide-y">

              {dataToRender.map((item) => (
                <div
                  key={item.symbol}
                  className="p-4 hover:bg-muted cursor-pointer"
                  onClick={() =>
                    router.push(`/${view}/${item.symbol}`)
                  }
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">
                        {item.symbol.replace(".NS", "")}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {view === "stocks" ? "NSE" : "Futures"}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">
                        ₹{item.price.toFixed(2)}
                      </div>
                      <div
                        className={`flex items-center text-sm ${
                          item.change >= 0 ? "positive" : "negative"
                        }`}
                      >
                        {item.change >= 0 ? (
                          <ArrowUp className="h-4 w-4 mr-1" />
                        ) : (
                          <ArrowDown className="h-4 w-4 mr-1" />
                        )}
                        {Math.abs(item.change).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {dataToRender.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">
                  No {view} found matching "{searchQuery}"
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
