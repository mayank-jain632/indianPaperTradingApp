import { NextResponse } from 'next/server';
import yahooFinance from 'yahoo-finance2';

export async function GET() {
    try {
        const symbols = [
            'RELIANCE.NS', 'TCS.NS', 'HDFCBANK.NS', 'INFY.NS', 'ICICIBANK.NS',
            'HINDUNILVR.NS', 'SBIN.NS', 'BHARTIARTL.NS', 'ITC.NS', 'LT.NS',
            'KOTAKBANK.NS', 'AXISBANK.NS', 'MARUTI.NS', 'ASIANPAINT.NS', 'WIPRO.NS',
            'HCLTECH.NS', 'ULTRACEMCO.NS', 'TITAN.NS', 'ADANIENT.NS', 'BAJFINANCE.NS',
            'HAVELLS.NS', 'BERGEPAINT.NS', 'PIDILITIND.NS', 'MCDOWELL-N.NS', 'GODREJCP.NS',
            'BAJAJHLDNG.NS', 'MUTHOOTFIN.NS', 'INDIGO.NS', 'BIOCON.NS', 'TATAPOWER.NS'
        ];

        const results = await Promise.all(
            symbols.map(async (symbol) => {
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
                } catch (err: any) {
                    console.error(`Error fetching ${symbol}:`, err);
                    return {
                        symbol,
                        price: 0,
                        change: 0,
                        volume: 0,
                        dayHigh: 0,
                        dayLow: 0,
                        error: err.message
                    };
                }
            })
        );

        return NextResponse.json(results);
    } catch (error) {
        console.error('Error in API route:', error);
        return NextResponse.json({ error: 'Failed to fetch stock data' }, { status: 500 });
    }
} 