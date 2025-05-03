export interface Transaction {
  type: "buy" | "sell"
  symbol: string
  quantity: number
  price: number
  date: string
}

export interface Holding {
  symbol: string
  quantity: number
  avgPrice: number
  currentValue: number
  pnl: number
  pnlPercentage: number
}
