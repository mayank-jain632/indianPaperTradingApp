"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useStockData } from "@/lib/stock-data-context"
import { TradingService } from "@/lib/trading-service"
import { useEffect, useState } from "react"
import { formatCurrency } from "@/lib/utils"

interface PortfolioSummaryProps {
  tradingService: TradingService
}

export function PortfolioSummary({ tradingService }: PortfolioSummaryProps) {
  const { stocks, loading: stocksLoading } = useStockData()
  const [balance, setBalance] = useState<number>(0)
  const [holdings, setHoldings] = useState<{ symbol: string; quantity: number }[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [balanceData, holdingsData] = await Promise.all([
          tradingService.getBalance(),
          tradingService.getHoldings()
        ])
        setBalance(balanceData)
        setHoldings(holdingsData)
      } catch (error) {
        console.error('Error fetching portfolio data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [tradingService])

  const calculateTotalValue = () => {
    if (stocksLoading || loading) return 0

    return holdings.reduce((total, holding) => {
      const stock = stocks.find(s => s.symbol === holding.symbol)
      return total + (stock?.currentPrice || 0) * holding.quantity
    }, 0)
  }

  if (loading || stocksLoading) {
    return <div>Loading...</div>
  }

  const totalValue = calculateTotalValue()

  return (
    <Card>
      <CardHeader>
        <CardTitle>Portfolio Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4">
          <div className="flex justify-between">
            <span>Available Balance:</span>
            <span>{formatCurrency(balance)}</span>
          </div>
          <div className="flex justify-between">
            <span>Total Holdings Value:</span>
            <span>{formatCurrency(totalValue)}</span>
          </div>
          <div className="flex justify-between font-bold">
            <span>Total Portfolio Value:</span>
            <span>{formatCurrency(balance + totalValue)}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  )
} 