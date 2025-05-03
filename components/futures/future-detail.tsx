"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useFutures } from "../contexts/future-context";
import { StockGraph } from "../stock-graph";

interface FutureDetailProps {
  symbol: string;
}

export function FutureDetail({ symbol }: FutureDetailProps) {
  const { futures } = useFutures();
  const future = futures.find(f => f.symbol === symbol);

  if (!future) {
    return <p className="text-muted-foreground">Loading futures data...</p>;
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{future.symbol}</h2>
            <p className="text-sm text-muted-foreground">Futures Contract</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold">₹{future.price.toFixed(2)}</span>
            <div className={`flex items-center ${future.change >= 0 ? "text-green-500" : "text-red-500"}`}>
              {future.change >= 0 ? "↑" : "↓"} {Math.abs(future.change).toFixed(2)}%
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">Volume: {future.volume.toLocaleString()}</p>
        <StockGraph symbol={future.symbol}></StockGraph>
      </CardContent>
    </Card>
  );
}
