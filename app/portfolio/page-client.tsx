"use client"

import { useState } from "react"
import { PortfolioHoldings } from "@/components/portfolio-holdings"
import { PortfolioSummary } from "@/components/portfolio-summary"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TransactionHistory } from "@/components/transaction-history"
import { useTradingService } from "@/components/contexts/trading-service-context"
import { useStocks } from "@/lib/stock-service"

export default function PortfolioPageClient() {
  const tradingService = useTradingService();
  const { stocks } = useStocks();

  return (
    <main className="flex flex-col p-4 gap-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Portfolio</h2>
      </div>

      <PortfolioSummary tradingService={tradingService} />

      <Tabs defaultValue="holdings" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="holdings">Holdings</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="holdings">
          <PortfolioHoldings tradingService={tradingService}/>
        </TabsContent>
        <TabsContent value="history">
          <TransactionHistory tradingService={tradingService}/>
        </TabsContent>
      </Tabs>
    </main>
  )
} 