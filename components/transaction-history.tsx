"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trade } from "@/lib/trading-service"
import { PortfolioHolding } from "@/lib/trading-service"
import { TradingService } from "@/lib/trading-service"
import { useEffect, useState } from "react"

interface PortfolioHistoryProps {
  tradingService: TradingService
}

export function TransactionHistory({tradingService}: PortfolioHistoryProps) {
  const [transaction, setTransactions] = useState<Trade[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadPortfolio() {
      try {
        setIsLoading(true)
        const [transactions] = await Promise.all([tradingService.getTradeHistory()])

        setTransactions(transactions)
      } catch(error) {
        console.log("Failed to load properties: ", error)
      } finally {
        setIsLoading(false)
      }
    }

    loadPortfolio()
  }, [tradingService])

  if (transaction.length === 0) {
    return (
      <Card>
        <CardContent className="p-6 text-center">
          <p className="text-muted-foreground">No transaction history yet.</p>
          <p className="text-sm text-muted-foreground mt-1">Your trading activity will appear here.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-0">
        <div className="divide-y">
          {transaction.slice().reverse().map((transaction, index) => (
            <div key={index} className="p-4">
              <div className="flex justify-between items-center mb-1">
                <div className="font-medium">{transaction.stockId.replace(".NS", "")}</div>
                <Badge variant={transaction.type === "BUY" ? "default" : "secondary"}>
                  {transaction.type === "BUY" ? "Buy" : "Sell"}
                </Badge>
              </div>
              <div className="flex justify-between items-center ">
                <div className="text-sm text-muted-foreground">
                  {transaction.quantity} shares @ ₹{transaction.price.toFixed(2)}
                </div>
                <div className="text-sm text-muted-foreground">
                  {new Date(transaction.timestamp).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "numeric",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit",
                    hour12: true,
                  })}
                </div>      
              </div>
              <div className="text-sm mt-1">
                Total: ₹
                {(transaction.quantity * transaction.price).toLocaleString("en-IN", { maximumFractionDigits: 2 })}
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
