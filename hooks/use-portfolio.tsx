"use client"

import type React from "react"

import { useState, useEffect, createContext, useContext } from "react"
import type { Transaction, Holding } from "@/types/portfolio"

interface PortfolioContextType {
  portfolioValue: number
  initialInvestment: number
  holdings: Holding[]
  transactions: Transaction[]
  executeOrder: (transaction: Transaction) => void
}

const initialPortfolioValue = 1000000 // ₹10,00,000

// Create context with default values
const PortfolioContext = createContext<PortfolioContextType>({
  portfolioValue: initialPortfolioValue,
  initialInvestment: initialPortfolioValue,
  holdings: [],
  transactions: [],
  executeOrder: () => {},
})

// Sample initial holdings for demo
const demoHoldings: Holding[] = [
  {
    symbol: "RELIANCE.NS",
    quantity: 10,
    avgPrice: 2500,
    currentValue: 25000,
    pnl: 1500,
    pnlPercentage: 6.38,
  },
  {
    symbol: "TCS.NS",
    quantity: 5,
    avgPrice: 3400,
    currentValue: 17500,
    pnl: 500,
    pnlPercentage: 2.94,
  },
  {
    symbol: "INFY.NS",
    quantity: 15,
    avgPrice: 1600,
    currentValue: 23250,
    pnl: -750,
    pnlPercentage: -3.13,
  },
]

// Sample transactions for demo
const demoTransactions: Transaction[] = [
  {
    type: "buy",
    symbol: "RELIANCE.NS",
    quantity: 10,
    price: 2500,
    date: "2023-04-15T10:30:00Z",
  },
  {
    type: "buy",
    symbol: "TCS.NS",
    quantity: 5,
    price: 3400,
    date: "2023-04-18T11:15:00Z",
  },
  {
    type: "buy",
    symbol: "INFY.NS",
    quantity: 15,
    price: 1600,
    date: "2023-04-20T09:45:00Z",
  },
]

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [holdings, setHoldings] = useState<Holding[]>(demoHoldings)
  const [transactions, setTransactions] = useState<Transaction[]>(demoTransactions)
  const [portfolioValue, setPortfolioValue] = useState(initialPortfolioValue)

  // Calculate portfolio value based on holdings and available cash
  useEffect(() => {
    const holdingsValue = holdings.reduce((total, holding) => total + holding.currentValue, 0)
    const availableCash =
      initialPortfolioValue -
      transactions.reduce((total, tx) => {
        if (tx.type === "buy") {
          return total + tx.price * tx.quantity
        } else {
          return total - tx.price * tx.quantity
        }
      }, 0)

    setPortfolioValue(holdingsValue + availableCash)
  }, [holdings, transactions])

  // Execute a buy or sell order
  const executeOrder = (transaction: Transaction) => {
    // Add transaction to history
    setTransactions((prev) => [transaction, ...prev])

    // Update holdings
    if (transaction.type === "buy") {
      // Check if already holding this stock
      const existingHoldingIndex = holdings.findIndex((h) => h.symbol === transaction.symbol)

      if (existingHoldingIndex >= 0) {
        // Update existing holding
        const updatedHoldings = [...holdings]
        const existing = updatedHoldings[existingHoldingIndex]

        const newQuantity = existing.quantity + transaction.quantity
        const newAvgPrice =
          (existing.quantity * existing.avgPrice + transaction.quantity * transaction.price) / newQuantity

        updatedHoldings[existingHoldingIndex] = {
          ...existing,
          quantity: newQuantity,
          avgPrice: newAvgPrice,
          currentValue: newQuantity * transaction.price,
          pnl: (transaction.price - newAvgPrice) * newQuantity,
          pnlPercentage: ((transaction.price - newAvgPrice) / newAvgPrice) * 100,
        }

        setHoldings(updatedHoldings)
      } else {
        // Add new holding
        setHoldings((prev) => [
          ...prev,
          {
            symbol: transaction.symbol,
            quantity: transaction.quantity,
            avgPrice: transaction.price,
            currentValue: transaction.quantity * transaction.price,
            pnl: 0,
            pnlPercentage: 0,
          },
        ])
      }
    } else if (transaction.type === "sell") {
      // Find the holding
      const existingHoldingIndex = holdings.findIndex((h) => h.symbol === transaction.symbol)

      if (existingHoldingIndex >= 0) {
        const updatedHoldings = [...holdings]
        const existing = updatedHoldings[existingHoldingIndex]

        // Calculate new quantity
        const newQuantity = existing.quantity - transaction.quantity

        if (newQuantity <= 0) {
          // Remove holding if all shares sold
          updatedHoldings.splice(existingHoldingIndex, 1)
        } else {
          // Update holding with remaining shares
          updatedHoldings[existingHoldingIndex] = {
            ...existing,
            quantity: newQuantity,
            currentValue: newQuantity * transaction.price,
            pnl: (transaction.price - existing.avgPrice) * newQuantity,
            pnlPercentage: ((transaction.price - existing.avgPrice) / existing.avgPrice) * 100,
          }
        }

        setHoldings(updatedHoldings)
      }
    }
  }

  return (
    <PortfolioContext.Provider
      value={{
        portfolioValue,
        initialInvestment: initialPortfolioValue,
        holdings,
        transactions,
        executeOrder,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  )
}

export const usePortfolio = () => useContext(PortfolioContext)
