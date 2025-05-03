"use client"

import { error } from "console";
import yahooFinance from 'yahoo-finance2';
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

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

// Export the symbols list for reuse
export const NSE_SYMBOLS = [
    // Large Cap
    'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'ICICIBANK.NS',
    'HINDUNILVR.NS', 'SBIN.NS', 'BHARTIARTL.NS', 'ITC.NS', 'LT.NS',
    'KOTAKBANK.NS', 'AXISBANK.NS', 'MARUTI.NS', 'ASIANPAINT.NS', 'WIPRO.NS',
    'HCLTECH.NS', 'ULTRACEMCO.NS', 'TITAN.NS', 'ADANIENT.NS', 'BAJFINANCE.NS',
    // Mid Cap
    'HAVELLS.NS', 'BERGEPAINT.NS', 'PIDILITIND.NS', 'MCDOWELL-N.NS', 'GODREJCP.NS',
    'BAJAJHLDNG.NS', 'MUTHOOTFIN.NS', 'INDIGO.NS', 'BIOCON.NS', 'TATAPOWER.NS',
];

// Add a delay helper function
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// Add retry logic for fetching quotes
// async function fetchQuoteWithRetry(symbol: string, retries = 3): Promise<any> {
//     for (let attempt = 1; attempt <= retries; attempt++) {
//         try {
//             const quote = await yahooFinance.quote(symbol, {
//                 validateResult: false,
//                 fields: ['regularMarketPrice', 'regularMarketChangePercent', 'regularMarketVolume', 'regularMarketDayHigh', 'regularMarketDayLow']
//             });
//             console.log(`Successfully fetched data for ${symbol}:`, quote);
//             return quote;
//         } catch (err: any) {
//             console.error(`Attempt ${attempt} failed for ${symbol}:`, err);
//             if (attempt === retries) {
//                 throw new Error(`Failed to fetch ${symbol} after ${retries} attempts: ${err.message}`);
//             }
//             // Wait before retrying - exponential backoff
//             await delay(2000 * attempt);
//         }
//     }
// }

// Function to split array into chunks
function chunk <T>(array: T[], chunkSize: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < array.length; i += chunkSize) {
        chunks.push(array.slice(i, i + chunkSize));
    }
    return chunks;
}


// Main function to fetch stock data
async function fetchStockData(): Promise<StockQuote[]> {
    try {
        const response = await fetch('/api/stocks');
        if (!response.ok) {
            throw new Error('Failed to fetch stock data');
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error in main execution:', error);
        return [];
    }
}

// Define the context type
interface StockContextType {
    stocks: StockQuote[];
    lastUpdated: Date | null;
    isLoading: boolean;
    error: string | null;
    refreshStocks: () => Promise<void>;
}

// Create the context
const StockContext = createContext<StockContextType | null>(null);

// Custom hook to use the stock context
export function useStocks() {
    const context = useContext(StockContext);
    if (!context) {
        throw new Error('useStocks must be used within a StockProvider');
    }
    return context;
}

// Provider component
export function StockProvider({ children }: { children: React.ReactNode }) {
    const [stocks, setStocks] = useState<StockQuote[]>([]);
    const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const refreshStocks = async () => {
        setIsLoading(true);
        try {
            const data = await fetchStockData();
            setStocks(data);
            setLastUpdated(new Date());
            setError(null);
        } catch (err) {
            setError('Failed to fetch stock data');
        } finally {
            setIsLoading(false);
        }
    };

    // Set up the interval for fetching data
    useEffect(() => {
        const FIFTEEN_MINUTES = 15 * 60 * 1000;
        
        // Initial fetch
        refreshStocks();

        // Set up interval for subsequent fetches
        const intervalId = setInterval(refreshStocks, FIFTEEN_MINUTES);
        
        console.log('Market monitoring started. Will update every 15 minutes...');

        // Cleanup
        return () => {
            clearInterval(intervalId);
        };
    }, []);

    const value = {
        stocks,
        lastUpdated,
        isLoading,
        error,
        refreshStocks
    };

    return (
        <StockContext.Provider value={value}>
            {children}
        </StockContext.Provider>
    );
}