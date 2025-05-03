"use client"

import { TradePanel } from "@/components/stocks/trade-panel"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { useStocks } from "@/lib/stock-service"
import { StockDetail } from "@/components/stocks/stock-detail"
import {StockGraph} from "@/components/stock-graph"


export function StockDetailPageClient({ symbol }: { symbol: string }) {
    const { stocks } = useStocks();
    const stock = stocks.find(s => s.symbol === symbol);
    

    if (!stock) {
        return <div>Loading...</div>;
    }

    return (
        <main className="flex flex-col p-4 gap-4 pb-20">
            <StockDetail symbol={symbol} />
            
            {/* <StockGraph></StockGraph>     */}


            <Tabs defaultValue="trade" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                    <TabsTrigger value="trade">Trade</TabsTrigger>
                    <TabsTrigger value="info">Information</TabsTrigger>
                </TabsList>

                
                
                <TabsContent value="trade">
                    
                        <TradePanel stock={stock} />
                    
                </TabsContent>
                <TabsContent value="info">
                    <Card className="p-4">
                        <h3 className="font-medium mb-2">About {symbol.replace(".NS", "")}</h3>
                        <p className="text-sm text-muted-foreground">
                            This is a paper trading platform. The stock information is fetched from Yahoo Finance for educational
                            purposes.
                        </p>
                    </Card>
                </TabsContent>
            </Tabs>
        </main>
    )
} 