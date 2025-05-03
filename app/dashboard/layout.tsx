import type { Metadata } from "next"
import DashboardLayoutClient from "./layout-client"

export const metadata: Metadata = {
  title: "Dashboard - TradeSim",
  description: "Your TradeSim dashboard",
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return <DashboardLayoutClient>{children}</DashboardLayoutClient>
}
