"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { StockQuote } from "@/lib/stock-service"

interface MarketOverviewProps {
  stocks: StockQuote[]
}

export function MarketOverview({ stocks }: MarketOverviewProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Market Overview</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {stocks.map((stock) => {
            const priceChange = stock.change
            const priceChangePercent = stock.change

            return (
              <div key={stock.symbol} className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium">{stock.symbol.replace(".NS", "")}</h3>
                  <p className="text-sm text-muted-foreground">NSE</p>
                </div>
                <div className="text-right">
                  <div className="font-medium">₹{stock.price.toFixed(2)}</div>
                  <div className={`text-sm ${priceChange >= 0 ? "text-green-500" : "text-red-500"}`}>
                    {priceChange >= 0 ? "↑" : "↓"} {Math.abs(priceChangePercent).toFixed(2)}%
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
