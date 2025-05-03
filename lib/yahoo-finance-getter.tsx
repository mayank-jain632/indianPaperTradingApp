import { Stock } from "@/types/stock"
import { error } from "console";

//import yahoo finance
const yahooFinance = require('yahoo-finance2').default;

// Define an interface for the stock quote data
export interface StockQuote {
    symbol: string;
    price: number;
    change: number;
    volume: number;
    dayHigh: number;
    dayLow: number;
    error?: any;
}

// Function to split array into chunks
function chunkArray(array: string[], chunkSize: number) {
    const chunks = [];
    for (let i = 0; i < array.length; i += chunkSize) {
        chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
}

//get the stock data from y finance
export async function getStockData_yFinance(): Promise<StockQuote[]> {
    try {
        // Top 100 NSE stocks by market cap (you can modify this list)
        const allSymbols = [
            // Large Cap
            'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'ICICIBANK.NS',
            'HINDUNILVR.NS', 'SBIN.NS', 'BHARTIARTL.NS', 'ITC.NS', 'LT.NS',
            'KOTAKBANK.NS', 'AXISBANK.NS', 'MARUTI.NS', 'ASIANPAINT.NS', 'WIPRO.NS',
            'HCLTECH.NS', 'ULTRACEMCO.NS', 'TITAN.NS', 'ADANIENT.NS', 'BAJFINANCE.NS',
            // Mid Cap
            'HAVELLS.NS', 'BERGEPAINT.NS', 'PIDILITIND.NS', 'MCDOWELL-N.NS', 'GODREJCP.NS',
            'BAJAJHLDNG.NS', 'MUTHOOTFIN.NS', 'INDIGO.NS', 'BIOCON.NS', 'TATAPOWER.NS',
        ];

        let allResults: StockQuote[] = [];
        const chunks = chunkArray(allSymbols, 10);
        
        for (let i = 0; i < chunks.length; i++) {
            const promises = chunks[i].map(async (symbol) => {
                try {
                    const quote = await yahooFinance.quote(symbol);
                    return {
                        symbol,
                        price: quote.regularMarketPrice,
                        change: quote.regularMarketChangePercent,
                        volume: quote.regularMarketVolume,
                        dayHigh: quote.regularMarketDayHigh,
                        dayLow: quote.regularMarketDayLow
                    };
                } catch (err) {
                    console.error(`Error fetching ${symbol}:`, error);
                    return { 
                        symbol, 
                        price: 0,
                        change: 0,
                        volume: 0,
                        dayHigh: 0,
                        dayLow: 0,
                        error: error 
                    };
                }
            });

            const results = await Promise.all(promises);
            allResults = [...allResults, ...results];

            // Small delay between chunks to avoid rate limits
            if (i < chunks.length - 1) {
                await new Promise(resolve => setTimeout(resolve, 5000));
            }
        }

        return allResults;

    } catch (error) {
        console.error('Error in main execution:', error);
        return [];
    }
}

// Export the symbols list separately if needed
export const NSE_SYMBOLS = [
    'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'ICICIBANK.NS',
    'HINDUNILVR.NS', 'SBIN.NS', 'BHARTIARTL.NS', 'ITC.NS', 'LT.NS',
    'KOTAKBANK.NS', 'AXISBANK.NS', 'MARUTI.NS', 'ASIANPAINT.NS', 'WIPRO.NS',
    'HCLTECH.NS', 'ULTRACEMCO.NS', 'TITAN.NS', 'ADANIENT.NS', 'BAJFINANCE.NS',
    'HAVELLS.NS', 'BERGEPAINT.NS', 'PIDILITIND.NS', 'MCDOWELL-N.NS', 'GODREJCP.NS',
    'BAJAJHLDNG.NS', 'MUTHOOTFIN.NS', 'INDIGO.NS', 'BIOCON.NS', 'TATAPOWER.NS',
];