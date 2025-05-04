import type { Metadata } from "next"
import { ProfileSummary } from "@/components/profile-summary"
import { ProfilePageClient } from "./page-client"

export const metadata: Metadata = {
  title: "Profile - TradeSim",
  description: "Your TradeSim profile",
}

export default function ProfilePage() {
  return <ProfilePageClient />
}
