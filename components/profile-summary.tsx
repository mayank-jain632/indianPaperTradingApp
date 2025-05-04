"use client"

import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { useEffect, useState } from "react" 
import { TradingService } from "@/lib/trading-service"


interface ProfileSummaryProps {
    tradingService: TradingService
}

export function ProfileSummary({ tradingService }: ProfileSummaryProps) {
  const [balance, setBalance] = useState<number>(0)
  const [portfolioValue, setPortfolioValue] = useState<number>(0)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadPortfolio() {
      try {
        setIsLoading(true)
        const [balance, portfolioValue] = await Promise.all([
          tradingService.getBalance(),
          tradingService.getPortfolioValue(),
        ]) 
        
        setBalance(balance)
        setPortfolioValue(portfolioValue)
      } catch (error) {
        console.error("Failed to load portfolio:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPortfolio()
  }, [tradingService])

  if (isLoading) {
    return <div> Loading Portfolio...</div>
  }

  return (
    
      <Card>
        <CardHeader>
          <CardTitle>Paper Trading Account</CardTitle>
          <CardDescription>Manage your virtual funds</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Balance</span>
              <span className="font-medium">₹{balance.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Initial Investment</span>
              <span className="font-medium">₹1,00,000</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total P&L</span>
              <span className="font-medium negative">₹{(balance-100000).toLocaleString("en-IN", { maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline">Reset Account</Button>
        </CardFooter>
      </Card>
    
  )
}
