"use client"

import { useEffect, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TradingService } from "@/lib/trading-service"
import { PortfolioHolding } from "@/lib/trading-service"
import { useStocks } from "@/lib/stock-service"
import { Trade } from "@/lib/trading-service"

interface PortfolioSummaryProps {
  tradingService: TradingService
}

export function PortfolioSummary({ tradingService }: PortfolioSummaryProps) {
  const { stocks } = useStocks();
  const [balance, setBalance] = useState<number>(0)
  const [portfolioValue, setPortfolioValue] = useState<number>(0)
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const [transaction, setTransactions] = useState<Trade[]>([])

  useEffect(() => {
    async function loadPortfolio() {
      try {
        setIsLoading(true)
        const [balance, portfolioValue, holdings, transactions] = await Promise.all([
          tradingService.getBalance(),
          tradingService.getPortfolioValue(),
          tradingService.getHoldingsArray(),
          tradingService.getTradeHistory()
        ]) 
        
        setBalance(balance)
        setPortfolioValue(portfolioValue)
        setHoldings(holdings)
        setTransactions(transactions)
      } catch (error) {
        console.error("Failed to load portfolio:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPortfolio()
  }, [tradingService])

  if (isLoading) {
    return <div>Loading portfolio...</div>
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Available Balance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">₹{balance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Portfolio Value</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">₹{portfolioValue.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
        </CardContent>
      </Card>
      <Card>
        <CardContent className="space-y-2 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-1xl font-medium text-muted-foreground">Total Holdings</span>
            <span className="text-2xl font-bold">{holdings.length}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-1xl font-medium text-muted-foreground">Total Trades</span>
            <span className="text-2xl font-bold">{transaction.length}</span>
          </div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">Portfolio PNL</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">₹{(balance - portfolioValue).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</div>
        </CardContent>
      </Card>
    </div>
  )
}
