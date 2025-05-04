"use client"

import type React from "react"
import { MobileNav } from "@/components/mobile-nav"
import { UserNav } from "@/components/user-nav"
import { Providers } from "./providers"
import { useEffect, useRef } from "react";

export default function DashboardLayoutClient({ children }: { children: React.ReactNode }) {
  const widgetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.type = "text/javascript";
    script.async = true;
    script.innerHTML = JSON.stringify({
      symbols: [
        { description: "Reliance", proName: "NSE-RELIANCE" },
        { description: "Infosys", proName: "NSE-INFY" },
        { description: "TCS", proName: "NSE-TCS" },
        { description: "HDFC Bank", proName: "NSE-HDFCBANK" },
        { description: "ICICI Bank", proName: "NSE-ICICIBANK" }
      ],
      showSymbolLogo: true,
      isTransparent: false,
      displayMode: "regular",
      colorTheme: "dark",
      locale: "en"
    });

    if (widgetRef.current) {
      widgetRef.current.innerHTML = ""; // clear any previous render
      widgetRef.current.appendChild(script);
    }
  }, []);

  return (
    <Providers>
      <div className="flex flex-col min-h-screen">
        <header className="border-b">
          <div className="flex h-16 items-center px-4">
            <div className="flex-1 ">
              <h1 className="text-xl font-bold">TradeSim</h1>
            </div>

            
            <div ref={widgetRef} className="tradingview-widget-container mx-5" />
            
            

            <div className="flex items-center gap-4">
              <UserNav />
            </div>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <MobileNav />
      </div>
    </Providers>
  );
}
