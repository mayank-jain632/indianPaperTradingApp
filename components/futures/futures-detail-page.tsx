"use client";

import { TradePanelFuture } from "./trade-panel-future";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { useFutures } from "../contexts/future-context";
import { FutureDetail } from "@/components/futures/future-detail";

export function FutureDetailPageClient({ symbol }: { symbol: string }) {
  const { futures } = useFutures();
  const future = futures.find(f => f.symbol === symbol);

  if (!future) {
    return <div>Loading...</div>;
  }

  return (
    <main className="flex flex-col p-4 gap-4 pb-20">
      <FutureDetail symbol={symbol} />

      <Tabs defaultValue="trade" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="trade">Trade Future</TabsTrigger>
          <TabsTrigger value="info">Information</TabsTrigger>
        </TabsList>

        <TabsContent value="trade">
          <TradePanelFuture future={future} />
        </TabsContent>

        <TabsContent value="info">
          <Card className="p-4">
            <h3 className="font-medium mb-2">{symbol} Info</h3>
            <p className="text-sm text-muted-foreground">
              This is a paper trading platform. The futures data is retrieved from Yahoo Finance and is for educational use only.
            </p>
          </Card>
        </TabsContent>
      </Tabs>
    </main>
  );
}
