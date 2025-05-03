import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { StockProvider } from "@/lib/stock-service"
import { TradingServiceProvider } from "@/components/contexts/trading-service-context"
import { FuturesProvider } from "@/components/contexts/future-context"
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "TradeSim - Indian Stock Market Paper Trading",
  description: "Paper trading app for the Indian stock market",
  generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          
          <StockProvider>
            <TradingServiceProvider userId="demoID">
            <FuturesProvider>
              {children}
              <Toaster richColors position="top-right" />
            </FuturesProvider>
            </TradingServiceProvider>
          </StockProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
