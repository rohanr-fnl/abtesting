"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { MoreHorizontal, TrendingUp } from "lucide-react"
import { useRouter } from "next/navigation"
import { mockExperiments, getProjectById } from "@/lib/mock-data"

const statusColors = {
  running: "bg-green-500/20 text-green-400 border-green-500/30",
  draft: "bg-muted text-muted-foreground border-border",
  completed: "bg-primary/20 text-primary border-primary/30",
  paused: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
}

export function RecentExperiments() {
  const router = useRouter()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Experiments</CardTitle>
          <CardDescription>Your latest A/B tests and their performance</CardDescription>
        </div>
        <Button variant="outline" size="sm" onClick={() => router.push("/dashboard/projects")}>
          View All Projects
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockExperiments.slice(0, 4).map((experiment) => {
            const project = getProjectById(experiment.projectId)

            return (
              <div
                key={experiment.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:bg-secondary/50 cursor-pointer"
                onClick={() => router.push(`/dashboard/projects/${experiment.projectId}/experiments/${experiment.id}`)}
              >
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className="font-medium hover:text-primary transition-colors">{experiment.name}</span>
                    <Badge variant="outline" className={statusColors[experiment.status as keyof typeof statusColors]}>
                      {experiment.status}
                    </Badge>
                  </div>
                  <div className="mt-1 flex items-center gap-4 text-sm text-muted-foreground">
                    {project && (
                      <span className="flex items-center gap-1">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: project.color }} />
                        {project.name}
                      </span>
                    )}
                    <span>{experiment.variants.length} variants</span>
                    <span>{experiment.traffic}% traffic</span>
                  </div>
                </div>

                {(experiment.status === "running" || experiment.status === "completed") && (
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-muted-foreground">Conv:</span>
                        <span className="font-medium text-primary">{experiment.metrics.conversionRate}%</span>
                        {experiment.metrics.improvement > 0 && <TrendingUp className="h-3 w-3 text-green-500" />}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-muted-foreground">Confidence</div>
                      <div className="text-lg font-bold">{experiment.metrics.confidence}%</div>
                    </div>
                  </div>
                )}

                <Button variant="ghost" size="icon" className="ml-4" onClick={(e) => e.stopPropagation()}>
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
