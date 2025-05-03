"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { useTradingService } from "@/components/contexts/trading-service-context";
import { Trade } from "@/lib/trading-service";
import router from "next/router";

interface FuturesQuote {
  symbol: string;
  price: number;
  change: number;
  volume: number;
}

interface TradePanelFutureProps {
  future: FuturesQuote;
}

export function TradePanelFuture({ future }: TradePanelFutureProps) {
  const [quantity, setQuantity] = useState("1");
  const [isLoading, setIsLoading] = useState(false);
  const tradingService = useTradingService();

  const handleTrade = async (isBuy: boolean) => {
    try {
      setIsLoading(true);
      const qty = parseInt(quantity);
      if (isNaN(qty) || qty <= 0) {
        toast.error("Please enter a valid quantity");
        return;
      }

      if (isBuy) {
        await tradingService.buyStock(future as any, qty); // cast since trading service expects StockQuote
        toast.success("Trade Successful", {
          description: `${qty} contracts of ${future.symbol} bought at ₹${future.price.toFixed(2)}`,
        });
      } else {
        await tradingService.sellStock(future as any, qty);
        toast.success("Trade Successful", {
          description: `${qty} contracts of ${future.symbol} sold at ₹${future.price.toFixed(2)}`,
        });
      }
    } catch (error) {
      toast.error(error instanceof Error ? error.message : `Failed to ${isBuy ? "buy" : "sell"} future`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="quantity">Quantity</Label>
        <Input
          id="quantity"
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          disabled={isLoading}
        />
      </div>

      <div className="flex gap-2">
        <Button className="flex-1" onClick={() => handleTrade(true)} disabled={isLoading}>
          Buy
        </Button>
        <Button className="flex-1" variant="outline" onClick={() => handleTrade(false)} disabled={isLoading}>
          Sell
        </Button>
      </div>

      <div className="text-sm text-muted-foreground">
        <p>Current Price: ₹{future.price.toFixed(2)}</p>
        <p>Total Value: ₹{(future.price * parseInt(quantity)).toFixed(2)}</p>
      </div>
    </div>
  );
}
