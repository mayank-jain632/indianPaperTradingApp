"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ArrowDown, ArrowUp, Search } from "lucide-react"
import { useState, useEffect } from "react"
import type { StockQuote } from "@/lib/stock-service"
import { useRouter } from "next/navigation"
import { useStocks } from "@/lib/stock-service"

export function StockList() {
  const router = useRouter()
  const { stocks, isLoading: loading, error, lastUpdated, refreshStocks } = useStocks()
  const [filteredStocks, setFilteredStocks] = useState<StockQuote[]>([])
  const [searchQuery, setSearchQuery] = useState("")

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredStocks(stocks)
    } else {
      const query = searchQuery.toLowerCase()
      const filtered = stocks.filter(
        (stock: StockQuote) =>
          stock.symbol.toLowerCase().includes(query) || stock.symbol.replace(".NS", "").toLowerCase().includes(query),
      )
      setFilteredStocks(filtered)
    }
  }, [searchQuery, stocks])

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search stocks..."
          className="pl-10"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="text-center py-8 text-muted-foreground">Loading stocks...</div>
          ) : (
            <div className="divide-y">
              {filteredStocks.map((stock) => (
                <div
                  key={stock.symbol}
                  className="p-4 hover:bg-muted cursor-pointer"
                  onClick={() => router.push(`/stocks/${stock.symbol}`)}
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-medium">{stock.symbol.replace(".NS", "")}</div>
                      <div className="text-sm text-muted-foreground">NSE</div>
                    </div>
                    <div className="text-right">
                      <div className="font-medium">₹{stock.price.toFixed(2)}</div>
                      <div className={`flex items-center text-sm ${stock.change >= 0 ? "positive" : "negative"}`}>
                        {stock.change >= 0 ? (
                          <ArrowUp className="h-4 w-4 mr-1" />
                        ) : (
                          <ArrowDown className="h-4 w-4 mr-1" />
                        )}
                        {Math.abs(stock.change).toFixed(2)}%
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {filteredStocks.length === 0 && (
                <div className="text-center py-8 text-muted-foreground">No stocks found matching "{searchQuery}"</div>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
