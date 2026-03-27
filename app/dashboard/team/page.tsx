import { Suspense } from "react"
import { TeamContent } from "@/components/dashboard/team-content"

export default function TeamPage() {
  return (
    <Suspense fallback={null}>
      <TeamContent />
    </Suspense>
  )
}
