"use client"

import type React from "react"

import { PortfolioProvider } from "@/hooks/use-portfolio"

export function Providers({ children }: { children: React.ReactNode }) {
  return <PortfolioProvider>{children}</PortfolioProvider>
}
