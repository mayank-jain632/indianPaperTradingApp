"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { BarChart2, Calendar, Home, LineChart, User } from "lucide-react"

export function MobileNav() {
  const pathname = usePathname()

  const navItems = [
    {
      label: "Home",
      href: "/dashboard",
      icon: Home,
      active: pathname === "/dashboard",
    },
    {
      label: "Stocks",
      href: "/stocks",
      icon: LineChart,
      active: pathname === "/stocks" || pathname.startsWith("/stocks/"),
    },
    {
      label: "Portfolio",
      href: "/portfolio",
      icon: BarChart2,
      active: pathname === "/portfolio",
    },
    {
      label: "Profile",
      href: "/profile",
      icon: User,
      active: pathname === "/profile",
    },
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 border-t bg-background z-10">
      <nav className="grid grid-cols-4 h-16">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center text-xs ${
              item.active ? "text-primary" : "text-muted-foreground"
            }`}
          >
            <item.icon className="h-5 w-5 mb-1" />
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  )
}
