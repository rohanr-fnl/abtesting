import { Suspense } from "react"
import { AuditContent } from "@/components/dashboard/audit-content"

export default function AuditPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-[50vh] items-center justify-center">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      }
    >
      <AuditContent />
    </Suspense>
  )
}
