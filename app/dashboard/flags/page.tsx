import { Suspense } from "react"
import { FlagsContent } from "@/components/dashboard/flags-content"

export default function FlagsPage() {
  return (
    <Suspense fallback={null}>
      <FlagsContent />
    </Suspense>
  )
}
