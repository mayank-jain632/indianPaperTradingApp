"use client"

import type React from "react"
import { MobileNav } from "@/components/mobile-nav"
import { UserNav } from "@/components/user-nav"
import { Providers } from "./providers"

export default function DashboardLayoutClient({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Providers>
      <div className="flex flex-col min-h-screen">
        <header className="border-b">
          <div className="flex h-16 items-center px-4">
            <div className="flex-1">
              <h1 className="text-xl font-bold">TradeSim</h1>
            </div>
            <div className="flex items-center gap-4">
              <UserNav />
            </div>
          </div>
        </header>
        <div className="flex-1">{children}</div>
        <MobileNav />
      </div>
    </Providers>
  )
} 