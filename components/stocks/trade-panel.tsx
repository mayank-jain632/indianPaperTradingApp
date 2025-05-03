"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import type { StockQuote } from "@/lib/stock-service"
import { useTradingService } from "../contexts/trading-service-context"
import { Trade } from "@/lib/trading-service"
import router from "next/router"

interface TradePanelProps {
  stock: StockQuote
  // onTrade: (symbol: string, quantity: number, isBuy: boolean) => Promise<void>
}

export function TradePanel({ stock }: Omit<TradePanelProps, "tradingService">) {
  const [quantity, setQuantity] = useState("1")
  const [isLoading, setIsLoading] = useState(false)
  const tradingService = useTradingService();

  const handleTrade = async (isBuy: boolean) => {
    try {
      setIsLoading(true)
      const qty = parseInt(quantity)
      if (isNaN(qty) || qty <= 0) {
        toast.error("Please enter a valid quantity")
        return
      }
      //await onTrade(stock.symbol, qty, isBuy)
      if(isBuy){
        console.log("buying");
        await tradingService.buyStock(stock, qty);

        toast.success("Trade Successful", {
          description: `${qty} shares of ${stock.symbol.replace(".NS", "")} bought at ₹${stock.price.toFixed(2)} each | Total Spent = ₹${stock.price * qty}`,
          duration: 4000,
        });
      } else {
        //sell
        console.log("Sellimg");
        await tradingService.sellStock(stock, qty);

        toast.success("Trade Successful", {
          description: `${qty} shares of ${stock.symbol.replace(".NS", "")} sold at ₹${stock.price.toFixed(2)} each | Total Spent = ₹${stock.price * qty}`,
          duration: 4000,
        });
      }


      

      
      
      
    } catch (error) {
      toast.error(error instanceof Error ? error.message : `Failed to ${isBuy ? "buy" : "sell"} stock`)
    } finally {
      setIsLoading(false)
    }
  }

  //console.log("stock", stock);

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
        <Button
          className="flex-1"
          onClick={() => handleTrade(true)}
          disabled={isLoading}
        >
          Buy
        </Button>
        <Button
          className="flex-1"
          variant="outline"
          onClick={() => handleTrade(false)}
          disabled={isLoading}
        >
          Sell
        </Button>
      </div>

      <div className="text-sm text-muted-foreground">
        <p>Current Price: ₹{stock.price.toFixed(2)}</p>
        <p>Total Value: ₹{(stock.price * parseInt(quantity)).toFixed(2)}</p>
      </div>
    </div>
  )
}
