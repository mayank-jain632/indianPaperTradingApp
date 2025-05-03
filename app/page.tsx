import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { ArrowRight, BarChart3, TrendingUp, Wallet } from "lucide-react"

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-24">
      <div className="w-full max-w-md flex flex-col items-center text-center mb-8">
        <h1 className="text-4xl font-bold mb-2">TradeSim</h1>
        <p className="text-muted-foreground mb-6">Paper trading platform for the Indian stock market</p>
        <div className="flex gap-4 w-full">
          <Button asChild className="flex-1">
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild variant="outline" className="flex-1">
            <Link href="/register">Register</Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-4 w-full max-w-md">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-primary" />
              Practice Trading
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Trade with virtual ₹1,00,000 and practice your investment strategies without risking real money.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-primary" />
              Real-Time Data
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              For the demo version access real data in 15 minute intervals from the top stocks on the National Stock Exchange (NSE).
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-xl flex items-center gap-2">
              <Wallet className="h-5 w-5 text-primary" />
              Track Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Monitor your portfolio performance and improve your trading strategies over time.
            </p>
          </CardContent>
          <CardFooter className="pt-0">
            <Button asChild variant="ghost" size="sm" className="gap-1 ml-auto">
              <Link href="/register">
                Get Started <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  )
}
