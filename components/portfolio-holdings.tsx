"use client"

import { Card, CardContent } from "@/components/ui/card"
import { ArrowDown, ArrowUp } from "lucide-react"
import { useRouter } from "next/navigation" // add this functionality to the toast
import { PortfolioHolding } from "@/lib/trading-service"
import { TradingService } from "@/lib/trading-service"
import { useEffect, useState } from "react"

interface PortfolioHoldingsProps {
  tradingService: TradingService
}

export function PortfolioHoldings({ tradingService }: PortfolioHoldingsProps) {
  const router = useRouter()

  // const { stocks } = useStocks();
  // const [balance, setBalance] = useState<number>(0)
  // const [portfolioValue, setPortfolioValue] = useState<number>(0)
  const [holdings, setHoldings] = useState<PortfolioHolding[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [PNL, setPNL] = useState(Number)

  useEffect(() => {
    async function loadPortfolio() {
      try {
        //const [balance, portfolioValue, holdings] = await Promise.all([
        setIsLoading(true)
        const[holdings] = await Promise.all([
          // tradingService.getBalance(),
          // tradingService.getPortfolioValue(),
          tradingService.getHoldingsArray()
        ]) 
        
        // setBalance(balance)
        // setPortfolioValue(portfolioValue)
        setHoldings(holdings)
      } catch (error) {
        console.error("Failed to load portfolio:", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPortfolio()
  }, [tradingService])

  //console.log(holdings.length)

  if (holdings.length === 0) {
    
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">You don't have any holdings yet.</p>
          <p className="text-sm text-muted-foreground mt-1">Start trading to build your portfolio.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="divide-y">
          {holdings.map((holding) => (
            <div
              key={holding.symbol}
              className="p-4 hover:bg-muted cursor-pointer"
              onClick={() => router.push(`/stocks/${holding.symbol}`)}
            >
              <div className="flex justify-between items-center mb-2">
                <div>
                  <div className="font-medium">{holding.symbol.replace(".NS", "")}</div>
                  <div className="text-sm text-muted-foreground">{holding.quantity} shares</div>
                </div>
                <div className="text-right">
                  <div className="font-medium">
                    ₹{holding.currentPrice.toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                  </div>
                  <div className="text-sm text-muted-foreground">Avg: ₹{holding.averageBuyPrice.toFixed(2)}</div>
                </div>
              </div>
              {/* ADD THIS LATER ON!!!
              
              <div className="flex justify-between items-center">
                <div className={`text-sm ${holding.pnl >= 0 ? "positive" : "negative"}`}>
                  {holding.pnl >= 0 ? "+" : ""}₹
                  {Math.abs(holding.pnl).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
                </div>
                <div className={`flex items-center text-sm ${holding.pnl >= 0 ? "positive" : "negative"}`}>
                  {holding.pnl >= 0 ? <ArrowUp className="h-4 w-4 mr-1" /> : <ArrowDown className="h-4 w-4 mr-1" />}
                  {Math.abs(holding.pnlPercentage).toFixed(2)}%
                </div>
              </div> */}

            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
