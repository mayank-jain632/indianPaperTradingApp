"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
//import type { StockQuote } from "@/lib/stock-service"


// interface TradePanelProps {
//   stock: StockQuote
//   onTrade: (symbol: string, quantity: number, isBuy: boolean) => Promise<void>
// }

export function TradePanel({ stock }) {
  // const [quantity, setQuantity] = useState("1")
  // const [isLoading, setIsLoading] = useState(false)

  // const handleTrade = async (isBuy: boolean) => {
  //   try {
  //     setIsLoading(true)
  //     const qty = parseInt(quantity)
  //     if (isNaN(qty) || qty <= 0) {
  //       toast.error("Please enter a valid quantity")
  //       return
  //     }
  //     await onTrade(stock.symbol, qty, isBuy)
  //     toast.success(`Successfully ${isBuy ? "bought" : "sold"} ${qty} shares of ${stock.symbol.replace(".NS", "")}`)
  //   } catch (error) {
  //     toast.error(error instanceof Error ? error.message : `Failed to ${isBuy ? "buy" : "sell"} stock`)
  //   } finally {
  //     setIsLoading(false)
  //   }
  // }

  // console.log("stock", stock);

  useEffect(() => {
    const script = document.createElement("script")
    script.type = "text/javascript";
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-symbol-info.js"
    script.async=true;
    script.innerHTML=`
    
    {
    "symbol":"RELIANCE",
    "width":"100%",
    "locale":"en",
    "colorTheme":"Dark",
    "isTransparent":true
    }
    `;
    const container = document.querySelector(
      ".tradingview-widget-container_widget"
    );
    if (container) {
      container.innerHTML = ""
      container.appendChild(script);
    }
  }, [Input])

  return (
    <div className="space-y-4">
      <div className="tradingview-widget-container_widget
        bg-gray-100 rounded-md mb-2 max-h-80">
      </div>
    </div>
    

  )
}
