"use client"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Beaker, Flag, ChevronRight, Plus } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { mockProjects, getExperimentsByProject, getFlagsByProject } from "@/lib/mock-data"

export function ProjectsOverview() {
  const router = useRouter()

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Your Projects</CardTitle>
          <CardDescription>Quick access to your A/B testing projects</CardDescription>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/projects">View All</Link>
          </Button>
          <Button size="sm" onClick={() => router.push("/dashboard/projects")}>
            <Plus className="mr-2 h-4 w-4" />
            New Project
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-2">
          {mockProjects.slice(0, 4).map((project) => {
            const experiments = getExperimentsByProject(project.id)
            const flags = getFlagsByProject(project.id)
            const runningExperiments = experiments.filter((e) => e.status === "running").length

            return (
              <div
                key={project.id}
                className="flex items-center justify-between rounded-lg border border-border bg-card p-4 transition-colors hover:bg-secondary/50 cursor-pointer group"
                onClick={() => router.push(`/dashboard/projects/${project.id}`)}
              >
                <div className="flex items-center gap-4">
                  <div
                    className="h-10 w-10 rounded-lg flex items-center justify-center text-white font-semibold"
                    style={{ backgroundColor: project.color }}
                  >
                    {project.name.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{project.name}</span>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          project.environment === "production"
                            ? "border-green-500/30 text-green-400"
                            : project.environment === "staging"
                              ? "border-yellow-500/30 text-yellow-400"
                              : "border-blue-500/30 text-blue-400"
                        }`}
                      >
                        {project.environment}
                      </Badge>
                    </div>
                    <div className="mt-1 flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Beaker className="h-3 w-3" />
                        {experiments.length}
                        {runningExperiments > 0 && (
                          <span className="text-green-400">({runningExperiments} active)</span>
                        )}
                      </span>
                      <span className="flex items-center gap-1">
                        <Flag className="h-3 w-3" />
                        {flags.length}
                      </span>
                    </div>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-foreground transition-colors" />
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
