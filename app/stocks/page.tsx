import type { Metadata } from "next"
import { StockList } from "@/components/stock-list"

export const metadata: Metadata = {
  title: "Stocks - TradeSim",
  description: "Browse and trade stocks on TradeSim",
}

export default function StocksPage() {
  return (
    <main className="flex flex-col p-4 gap-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Stocks</h2>
      </div>

      <StockList />
    </main>
  )
}
