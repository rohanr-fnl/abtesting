import { Suspense } from "react"
import { ExperimentsContent } from "@/components/dashboard/experiments-content"

export default function ExperimentsPage() {
  return (
    <Suspense fallback={null}>
      <ExperimentsContent />
    </Suspense>
  )
}
