import type { Metadata } from "next"
import PortfolioPageClient from "./page-client"

export const metadata: Metadata = {
  title: "Portfolio - TradeSim",
  description: "Your TradeSim portfolio",
}

export default function PortfolioPage() {
  return <PortfolioPageClient />
}
