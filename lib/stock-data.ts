import type { StockData } from "@/types/stock"

// Mock data based on the provided Yahoo Finance code
const mockStockData: StockData[] = [
  {
    symbol: "RELIANCE.NS",
    price: 2650.75,
    change: 1.25,
    volume: 3245678,
    dayHigh: 2675.5,
    dayLow: 2630.25,
  },
  {
    symbol: "TCS.NS",
    price: 3500.3,
    change: -0.45,
    volume: 1245678,
    dayHigh: 3525.8,
    dayLow: 3480.15,
  },
  {
    symbol: "HDFCBANK.NS",
    price: 1675.9,
    change: 0.85,
    volume: 2145678,
    dayHigh: 1690.25,
    dayLow: 1665.4,
  },
  {
    symbol: "INFY.NS",
    price: 1550.25,
    change: -1.2,
    volume: 1845678,
    dayHigh: 1575.3,
    dayLow: 1545.1,
  },
  {
    symbol: "ICICIBANK.NS",
    price: 980.5,
    change: 1.75,
    volume: 1645678,
    dayHigh: 990.25,
    dayLow: 975.3,
  },
  {
    symbol: "HINDUNILVR.NS",
    price: 2450.75,
    change: -0.35,
    volume: 745678,
    dayHigh: 2465.5,
    dayLow: 2440.25,
  },
  {
    symbol: "SBIN.NS",
    price: 625.9,
    change: 2.15,
    volume: 3845678,
    dayHigh: 635.25,
    dayLow: 620.4,
  },
  {
    symbol: "BHARTIARTL.NS",
    price: 875.25,
    change: 0.95,
    volume: 1245678,
    dayHigh: 880.3,
    dayLow: 870.1,
  },
  {
    symbol: "ITC.NS",
    price: 425.5,
    change: -0.75,
    volume: 2645678,
    dayHigh: 430.25,
    dayLow: 422.3,
  },
  {
    symbol: "LT.NS",
    price: 2850.75,
    change: 1.45,
    volume: 945678,
    dayHigh: 2875.5,
    dayLow: 2840.25,
  },
  {
    symbol: "KOTAKBANK.NS",
    price: 1750.9,
    change: -0.25,
    volume: 845678,
    dayHigh: 1765.25,
    dayLow: 1745.4,
  },
  {
    symbol: "AXISBANK.NS",
    price: 975.25,
    change: 1.35,
    volume: 1445678,
    dayHigh: 985.3,
    dayLow: 970.1,
  },
  {
    symbol: "MARUTI.NS",
    price: 10250.5,
    change: 0.65,
    volume: 345678,
    dayHigh: 10300.25,
    dayLow: 10200.3,
  },
  {
    symbol: "ASIANPAINT.NS",
    price: 3150.75,
    change: -1.15,
    volume: 545678,
    dayHigh: 3175.5,
    dayLow: 3140.25,
  },
  {
    symbol: "WIPRO.NS",
    price: 450.9,
    change: -2.25,
    volume: 1845678,
    dayHigh: 465.25,
    dayLow: 450.4,
  },
  {
    symbol: "HCLTECH.NS",
    price: 1250.25,
    change: 0.55,
    volume: 945678,
    dayHigh: 1260.3,
    dayLow: 1245.1,
  },
  {
    symbol: "ULTRACEMCO.NS",
    price: 8450.5,
    change: 1.85,
    volume: 245678,
    dayHigh: 8500.25,
    dayLow: 8400.3,
  },
  {
    symbol: "TITAN.NS",
    price: 2750.75,
    change: 0.45,
    volume: 645678,
    dayHigh: 2775.5,
    dayLow: 2740.25,
  },
  {
    symbol: "ADANIENT.NS",
    price: 2450.9,
    change: -1.75,
    volume: 1945678,
    dayHigh: 2500.25,
    dayLow: 2450.4,
  },
  {
    symbol: "BAJFINANCE.NS",
    price: 6850.25,
    change: 2.35,
    volume: 745678,
    dayHigh: 6900.3,
    dayLow: 6800.1,
  },
  {
    symbol: "HAVELLS.NS",
    price: 1350.5,
    change: 0.95,
    volume: 445678,
    dayHigh: 1365.25,
    dayLow: 1345.3,
  },
  {
    symbol: "BERGEPAINT.NS",
    price: 750.75,
    change: -0.55,
    volume: 345678,
    dayHigh: 760.5,
    dayLow: 745.25,
  },
  {
    symbol: "PIDILITIND.NS",
    price: 2550.9,
    change: 1.15,
    volume: 245678,
    dayHigh: 2575.25,
    dayLow: 2540.4,
  },
  {
    symbol: "MCDOWELL-N.NS",
    price: 950.25,
    change: 0.75,
    volume: 545678,
    dayHigh: 960.3,
    dayLow: 945.1,
  },
  {
    symbol: "GODREJCP.NS",
    price: 1150.5,
    change: -0.85,
    volume: 345678,
    dayHigh: 1165.25,
    dayLow: 1145.3,
  },
  {
    symbol: "BAJAJHLDNG.NS",
    price: 7250.75,
    change: 1.65,
    volume: 145678,
    dayHigh: 7300.5,
    dayLow: 7225.25,
  },
  {
    symbol: "MUTHOOTFIN.NS",
    price: 1450.9,
    change: 2.25,
    volume: 445678,
    dayHigh: 1475.25,
    dayLow: 1440.4,
  },
  {
    symbol: "INDIGO.NS",
    price: 2950.25,
    change: -1.35,
    volume: 345678,
    dayHigh: 2975.3,
    dayLow: 2940.1,
  },
  {
    symbol: "BIOCON.NS",
    price: 350.5,
    change: 0.45,
    volume: 845678,
    dayHigh: 355.25,
    dayLow: 348.3,
  },
  {
    symbol: "TATAPOWER.NS",
    price: 275.75,
    change: 3.25,
    volume: 4845678,
    dayHigh: 280.5,
    dayLow: 270.25,
  },
]

// Function to add some randomness to stock prices for demo purposes
function addRandomness(data: StockData[]): StockData[] {
  return data.map((stock) => {
    const randomFactor = (Math.random() * 2 - 1) * 0.5 // Random between -0.5% and +0.5%
    const priceChange = stock.price * (randomFactor / 100)
    const newPrice = stock.price + priceChange

    return {
      ...stock,
      price: newPrice,
      change: stock.change + randomFactor,
      dayHigh: Math.max(stock.dayHigh, newPrice),
      dayLow: Math.min(stock.dayLow, newPrice),
    }
  })
}

// This function simulates fetching stock data from Yahoo Finance
export async function getStockData(): Promise<StockData[]> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500))

  // Return mock data with some randomness to simulate live updates
  return addRandomness(mockStockData)
}

// In a real app, this would use the Yahoo Finance code you provided
// export async function getStockData_yFinance() {
//   // Implementation using the Yahoo Finance code
// }
