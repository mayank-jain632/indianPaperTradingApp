import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export const metadata: Metadata = {
  title: "Profile - TradeSim",
  description: "Your TradeSim profile",
}

export default function ProfilePage() {
  return (
    <main className="flex flex-col p-4 gap-4 pb-20">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Profile</h2>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Account Information</CardTitle>
          <CardDescription>Manage your account settings</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input id="name" defaultValue="John Doe" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" defaultValue="john.doe@example.com" />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Customize your trading experience</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="notifications">Notifications</Label>
              <p className="text-sm text-muted-foreground">Receive alerts for price changes</p>
            </div>
            <Switch id="notifications" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label htmlFor="dark-mode">Dark Mode</Label>
              <p className="text-sm text-muted-foreground">Use dark theme</p>
            </div>
            <Switch id="dark-mode" defaultChecked />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Paper Trading Account</CardTitle>
          <CardDescription>Manage your virtual funds</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Current Balance</span>
              <span className="font-medium">₹9,85,420.75</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Initial Investment</span>
              <span className="font-medium">₹10,00,000.00</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Total P&L</span>
              <span className="font-medium negative">-₹14,579.25</span>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline">Reset Account</Button>
        </CardFooter>
      </Card>
    </main>
  )
}
