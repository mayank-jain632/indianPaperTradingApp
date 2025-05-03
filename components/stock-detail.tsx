"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStocks } from "@/lib/stock-service"
import type { StockQuote } from "@/lib/stock-service"
import { useState } from "react"
import { StockGraph } from "./stock-graph"

interface StockDetailProps {
  symbol: string
}

export function StockDetail({ symbol }: StockDetailProps) {
  const { stocks } = useStocks()
  const stock = stocks.find((s) => s.symbol === symbol)

  if (!stock) {
    return <p className="text-muted-foreground">Loading stock data...</p>
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold">{stock.symbol.replace(".NS", "")}</h2>
            <p className="text-sm text-muted-foreground">NSE: {stock.symbol}</p>
          </div>
          <div className="text-right">
            <span className="text-3xl font-bold">₹{stock.price.toFixed(2)}</span>
            <div className={`flex items-center ${stock.change >= 0 ? "text-green-500" : "text-red-500"}`}>
              {stock.change >= 0 ? "↑" : "↓"} {Math.abs(stock.change).toFixed(2)}%
            </div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex" style={{height: "200%"}}>
          {/* <div>
            <h3 className="text-sm font-medium text-muted-foreground">Open</h3>
            <p className="text-lg">₹{stock.dayHigh.toFixed(2)}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">High</h3>
            <p className="text-lg">₹{stock.dayHigh.toFixed(2)}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">Low</h3>
            <p className="text-lg">₹{stock.dayLow.toFixed(2)}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted-foreground">Volume</h3>
            <p className="text-lg">{stock.volume.toLocaleString()}</p>
          </div> */}
          <StockGraph symbol={stock.symbol}></StockGraph>
        </div>
      </CardContent>
    </Card>
  )
}
