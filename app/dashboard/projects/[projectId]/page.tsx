"use client"

import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Plus, Beaker, Flag, BarChart3, Settings, MoreHorizontal, Play, Pause, Eye } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { getProjectById, getExperimentsByProject, getFlagsByProject, getActivityByProject } from "@/lib/mock-data"

const statusColors = {
  running: "bg-green-500/20 text-green-400 border-green-500/30",
  completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  paused: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  draft: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
}

export default function ProjectDetailPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.projectId as string

  const project = getProjectById(projectId)
  const experiments = getExperimentsByProject(projectId)
  const flags = getFlagsByProject(projectId)
  const activity = getActivityByProject(projectId)

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-xl font-semibold">Project not found</h2>
        <p className="text-muted-foreground mt-2">The project you're looking for doesn't exist.</p>
        <Button className="mt-4" onClick={() => router.push("/dashboard/projects")}>
          Back to Projects
        </Button>
      </div>
    )
  }

  const runningExperiments = experiments.filter((e) => e.status === "running").length
  const enabledFlags = flags.filter((f) => f.enabled).length

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Link
          href="/dashboard/projects"
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground w-fit"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div
              className="h-12 w-12 rounded-xl flex items-center justify-center text-white font-bold text-xl"
              style={{ backgroundColor: project.color }}
            >
              {project.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-semibold text-foreground">{project.name}</h1>
                <Badge
                  variant="outline"
                  className={`${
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
              <p className="text-sm text-muted-foreground mt-1">{project.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={() => router.push(`/dashboard/projects/${projectId}/settings`)}>
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Beaker className="h-4 w-4" />
              Total Experiments
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{experiments.length}</div>
            <p className="text-xs text-muted-foreground">{runningExperiments} currently running</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Flag className="h-4 w-4" />
              Feature Flags
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{flags.length}</div>
            <p className="text-xs text-muted-foreground">{enabledFlags} enabled</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <BarChart3 className="h-4 w-4" />
              Total Visitors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{(project.totalVisitors / 1000).toFixed(1)}k</div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Avg. Conversion Rate</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {experiments.length > 0
                ? (experiments.reduce((acc, exp) => acc + exp.metrics.conversionRate, 0) / experiments.length).toFixed(
                    1,
                  )
                : 0}
              %
            </div>
            <p className="text-xs text-muted-foreground">Across all experiments</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="experiments" className="space-y-4">
        <TabsList>
          <TabsTrigger value="experiments">Experiments ({experiments.length})</TabsTrigger>
          <TabsTrigger value="flags">Feature Flags ({flags.length})</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="experiments" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => router.push(`/dashboard/projects/${projectId}/new-experiment`)}>
              <Plus className="mr-2 h-4 w-4" />
              New Experiment
            </Button>
          </div>

          {experiments.length === 0 ? (
            <Card className="py-12">
              <CardContent className="flex flex-col items-center justify-center">
                <div className="rounded-full bg-muted p-3">
                  <Beaker className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-medium">No experiments yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">Create your first experiment to start testing.</p>
                <Button className="mt-4" onClick={() => router.push(`/dashboard/projects/${projectId}/new-experiment`)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Experiment
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {experiments.map((experiment) => (
                <Card
                  key={experiment.id}
                  className="cursor-pointer transition-all hover:border-primary/50"
                  onClick={() => router.push(`/dashboard/projects/${projectId}/experiments/${experiment.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{experiment.name}</span>
                            <Badge variant="outline" className={statusColors[experiment.status]}>
                              {experiment.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{experiment.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <div className="text-sm font-medium">{experiment.metrics.conversionRate}% conversion</div>
                          <div className="text-xs text-muted-foreground">
                            {experiment.metrics.confidence}% confidence
                          </div>
                        </div>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                              <Eye className="mr-2 h-4 w-4" />
                              View Details
                            </DropdownMenuItem>
                            {experiment.status === "running" ? (
                              <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                <Pause className="mr-2 h-4 w-4" />
                                Pause
                              </DropdownMenuItem>
                            ) : experiment.status !== "completed" ? (
                              <DropdownMenuItem onClick={(e) => e.stopPropagation()}>
                                <Play className="mr-2 h-4 w-4" />
                                Start
                              </DropdownMenuItem>
                            ) : null}
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive" onClick={(e) => e.stopPropagation()}>
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="flags" className="space-y-4">
          <div className="flex justify-end">
            <Button onClick={() => router.push(`/dashboard/projects/${projectId}/flags/new`)}>
              <Plus className="mr-2 h-4 w-4" />
              New Flag
            </Button>
          </div>

          {flags.length === 0 ? (
            <Card className="py-12">
              <CardContent className="flex flex-col items-center justify-center">
                <div className="rounded-full bg-muted p-3">
                  <Flag className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="mt-4 text-lg font-medium">No feature flags yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Create your first feature flag to control feature rollouts.
                </p>
                <Button className="mt-4" onClick={() => router.push(`/dashboard/projects/${projectId}/flags/new`)}>
                  <Plus className="mr-2 h-4 w-4" />
                  Create Flag
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {flags.map((flag) => (
                <Card key={flag.id}>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`h-3 w-3 rounded-full ${flag.enabled ? "bg-green-500" : "bg-zinc-500"}`} />
                        <div className="flex flex-col">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{flag.name}</span>
                            <code className="text-xs bg-muted px-1.5 py-0.5 rounded">{flag.key}</code>
                          </div>
                          <p className="text-sm text-muted-foreground mt-1">{flag.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex gap-1">
                          {flag.environments.map((env) => (
                            <Badge key={env} variant="outline" className="text-xs">
                              {env}
                            </Badge>
                          ))}
                        </div>
                        <Badge variant={flag.enabled ? "default" : "secondary"}>
                          {flag.enabled ? "Enabled" : "Disabled"}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="activity" className="space-y-4">
          {activity.length === 0 ? (
            <Card className="py-12">
              <CardContent className="flex flex-col items-center justify-center">
                <h3 className="text-lg font-medium">No activity yet</h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  Activity will appear here when experiments are created or modified.
                </p>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-4">
                <div className="space-y-4">
                  {activity.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 pb-4 border-b last:border-0 last:pb-0">
                      <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                      <div className="flex-1">
                        <p className="text-sm">{item.message}</p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {item.user} · {item.timestamp}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
