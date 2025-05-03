import type { Metadata } from "next"
//import { FuturesList } from "@/components/future-list"
import { StockFuturesToggleList } from "@/components/stock-list"

export const metadata: Metadata = {
  title: "Futures - TradeSim",
  description: "Browse and trade stocks on TradeSim",
}

export default function StocksPage() {
  return (
    <main className="flex flex-col p-4 gap-4 pb-20">
      <div className="flex items-center justify-between">
      </div>

      {/* <FuturesList /> */}
        <StockFuturesToggleList />
    </main>
  )
}
