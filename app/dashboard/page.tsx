"use client"

import { useEffect, useState } from "react"
import { MarketOverview } from "@/components/market-overview"
import { WatchlistCard } from "@/components/watchlist-card"
import { PortfolioSummary } from "@/components/portfolio-summary"
// import { TradingService } from "@/lib/trading-service"
import { Stock } from "@/types/stock"
import { useStocks } from "@/lib/stock-service"
import { useTradingService } from "@/components/contexts/trading-service-context"

export default function DashboardPage() {
  //const [tradingService] = useState(() => new TradingService("demoId")) // In a real app, this would come from auth
  const tradingService = useTradingService();
  const { stocks, isLoading, error } = useStocks()

  if (isLoading) return <div>Loading...</div>
  if (error) return <div>Error: {error}</div>

  return (
    <main className="flex flex-col p-4 gap-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Dashboard</h2>
      </div>

      <PortfolioSummary tradingService={tradingService} />

      <MarketOverview stocks={stocks} />

      <WatchlistCard stocks={stocks} />
    </main>
  )
}
