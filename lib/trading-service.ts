import type { StockQuote } from "@/lib/stock-service"
import { generateUUID } from "./generateUUID"


export interface Trade {
  id: string
  userId: string
  stockId: string
  type: 'BUY' | 'SELL'
  quantity: number
  price: number
  timestamp: Date
}

export interface PortfolioHolding {
  stockId: string
  symbol: string
  quantity: number
  averageBuyPrice: number
  currentPrice: number
}

export class TradingService {
  private trades: Trade[] = []
  private holdings: Map<string, PortfolioHolding> = new Map()
  private balance: number = 100000 // Starting balance of 1 lakh INR

  constructor(private userId: string) {}

  async getBalance(): Promise<number> {
    console.log("Getting balance");
    return this.balance
  }

  async getHoldingsArray(): Promise<PortfolioHolding[]> {
    return Array.from(this.holdings.values());
  }

  async getHoldingsMap(): Promise<Map<string, PortfolioHolding>> {
    return this.holdings;
  }

  async getTradeHistory(): Promise<Trade[]> {
    return this.trades.filter(trade => trade.userId === this.userId)
  }

  async pushTrade(trade: Trade) {
    this.trades.push(trade)
  }

  async buyStock(stock: StockQuote, quantity: number): Promise<Trade> {
    console.log("buying");
    const totalCost = stock.price * quantity
    
    if (totalCost > this.balance) {
      throw new Error('Insufficient balance')
    }

    const trade: Trade = {
      id: generateUUID(),
      userId: this.userId, // change later on
      stockId: stock.symbol,
      type: 'BUY',
      quantity,
      price: stock.price,
      timestamp: new Date()
    }

    // Update holdings
    const existingHolding = this.holdings.get(stock.symbol)
    if (existingHolding) {
      const newQuantity = existingHolding.quantity + quantity
      const newAveragePrice = 
        ((existingHolding.quantity * existingHolding.averageBuyPrice) + 
         (quantity * stock.price)) / newQuantity
      
      this.holdings.set(stock.symbol, {
        ...existingHolding,
        quantity: newQuantity,
        averageBuyPrice: newAveragePrice,
        currentPrice: stock.price
      })
    } else {
      this.holdings.set(stock.symbol, {
        stockId: stock.symbol,
        symbol: stock.symbol,
        quantity,
        averageBuyPrice: stock.price,
        currentPrice: stock.price
      })
    }

    // Update balance and record trade
    this.balance -= totalCost
    this.trades.push(trade)

    console.log("bought");

    return trade
  }

  async sellStock(stock: StockQuote, quantity: number): Promise<Trade> {
    console.log("Selling stock");
    const holding = this.holdings.get(stock.symbol)
    
    if (!holding || holding.quantity < quantity) {
      throw new Error('Insufficient holdings')
    }

    const trade: Trade = {
      id: generateUUID(),
      userId: this.userId,
      stockId: stock.symbol,
      type: 'SELL',
      quantity,
      price: stock.price,
      timestamp: new Date()
    }

    // Update holdings
    const newQuantity = holding.quantity - quantity
    if (newQuantity === 0) {
      this.holdings.delete(stock.symbol)
    } else {
      this.holdings.set(stock.symbol, {
        ...holding,
        quantity: newQuantity,
        currentPrice: stock.price
      })
    }

    // Update balance and record trade
    const totalValue = stock.price * quantity
    this.balance += totalValue
    this.trades.push(trade)

    console.log("sold");
    return trade
  }

  async getPortfolioValue(): Promise<number> {
    const holdings = await this.getHoldingsArray()
    return holdings.reduce((total, holding) => {
      return total + (holding.quantity * holding.currentPrice)
    }, this.balance)
  }
} 