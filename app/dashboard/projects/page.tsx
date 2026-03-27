import { Suspense } from "react"
import { ProjectsContent } from "@/components/dashboard/projects-content"

export default function ProjectsPage() {
  return (
    <Suspense fallback={null}>
      <ProjectsContent />
    </Suspense>
  )
}
