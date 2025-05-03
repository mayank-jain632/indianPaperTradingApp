export interface StockData {
  symbol: string
  price: number
  change: number
  volume: number
  dayHigh: number
  dayLow: number
}

export interface Stock {
  id: string
  symbol: string
  name: string
  currentPrice: number
  dayHigh: number
  dayLow: number
  openPrice: number
  previousClose: number
  volume: number
  marketCap: number
  sector: string
  exchange: string
  lastUpdated: Date
}
