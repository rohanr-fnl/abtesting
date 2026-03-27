"use client"

import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Play, Pause, MoreHorizontal, TrendingUp, Users, Target, Trophy } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts"
import { getProjectById, mockExperiments } from "@/lib/mock-data"

const statusColors = {
  running: "bg-green-500/20 text-green-400 border-green-500/30",
  completed: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  paused: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  draft: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
}

const conversionData = [
  { date: "Dec 18", control: 7.2, variant: 7.8 },
  { date: "Dec 19", control: 7.5, variant: 8.2 },
  { date: "Dec 20", control: 7.3, variant: 8.5 },
  { date: "Dec 21", control: 7.8, variant: 8.9 },
  { date: "Dec 22", control: 7.6, variant: 9.1 },
  { date: "Dec 23", control: 8.0, variant: 9.3 },
  { date: "Dec 24", control: 8.1, variant: 9.0 },
]

export default function ExperimentDetailPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.projectId as string
  const experimentId = params.experimentId as string

  const project = getProjectById(projectId)
  const experiment = mockExperiments.find((e) => e.id === experimentId)

  if (!project || !experiment) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-xl font-semibold">Experiment not found</h2>
        <Button className="mt-4" onClick={() => router.push(`/dashboard/projects/${projectId}`)}>
          Back to Project
        </Button>
      </div>
    )
  }

  const totalVisitors = experiment.variants.reduce((acc, v) => acc + v.visitors, 0)
  const totalConversions = experiment.variants.reduce((acc, v) => acc + v.conversions, 0)

  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Link
          href={`/dashboard/projects/${projectId}`}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground w-fit"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {project.name}
        </Link>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl font-semibold text-foreground">{experiment.name}</h1>
              <Badge variant="outline" className={statusColors[experiment.status]}>
                {experiment.status}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mt-1">{experiment.description}</p>
          </div>
          <div className="flex items-center gap-2">
            {experiment.status === "running" ? (
              <Button variant="outline">
                <Pause className="mr-2 h-4 w-4" />
                Pause
              </Button>
            ) : experiment.status !== "completed" ? (
              <Button>
                <Play className="mr-2 h-4 w-4" />
                Start
              </Button>
            ) : null}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="icon">
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem>Duplicate</DropdownMenuItem>
                <DropdownMenuItem>Export Data</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Visitors
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalVisitors.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Target className="h-4 w-4" />
              Conversions
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalConversions.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Improvement
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${experiment.metrics.improvement > 0 ? "text-green-400" : "text-red-400"}`}
            >
              {experiment.metrics.improvement > 0 ? "+" : ""}
              {experiment.metrics.improvement}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Trophy className="h-4 w-4" />
              Confidence
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{experiment.metrics.confidence}%</div>
            <Progress value={experiment.metrics.confidence} className="mt-2 h-1.5" />
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Conversion Rate Over Time</CardTitle>
            <CardDescription>Daily conversion rates by variant</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={conversionData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="date" stroke="#888" fontSize={12} />
                  <YAxis stroke="#888" fontSize={12} unit="%" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #333",
                      borderRadius: "8px",
                    }}
                  />
                  <Line type="monotone" dataKey="control" stroke="#888" strokeWidth={2} dot={false} name="Control" />
                  <Line type="monotone" dataKey="variant" stroke="#8b5cf6" strokeWidth={2} dot={false} name="Variant" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Variant Performance</CardTitle>
            <CardDescription>Comparison of all variants</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={experiment.variants.map((v) => ({
                    name: v.name,
                    conversions: v.conversions,
                    rate: ((v.conversions / v.visitors) * 100).toFixed(1),
                  }))}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                  <XAxis dataKey="name" stroke="#888" fontSize={12} />
                  <YAxis stroke="#888" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1a1a1a",
                      border: "1px solid #333",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="conversions" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Variants Table */}
      <Card>
        <CardHeader>
          <CardTitle>Variant Details</CardTitle>
          <CardDescription>Detailed breakdown of each variant's performance</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {experiment.variants.map((variant, index) => {
              const conversionRate = ((variant.conversions / variant.visitors) * 100).toFixed(2)
              const isWinner = index === 1 && experiment.metrics.confidence >= 95

              return (
                <div
                  key={variant.id}
                  className={`p-4 rounded-lg border ${isWinner ? "border-green-500/50 bg-green-500/5" : "bg-muted/30"}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`h-10 w-10 rounded-lg flex items-center justify-center font-semibold ${
                          index === 0 ? "bg-zinc-700 text-zinc-300" : "bg-primary text-primary-foreground"
                        }`}
                      >
                        {variant.name.charAt(0)}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{variant.name}</span>
                          {isWinner && (
                            <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Winner</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{variant.traffic}% traffic allocation</p>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-8 text-right">
                      <div>
                        <div className="text-lg font-semibold">{variant.visitors.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">Visitors</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold">{variant.conversions.toLocaleString()}</div>
                        <div className="text-xs text-muted-foreground">Conversions</div>
                      </div>
                      <div>
                        <div className="text-lg font-semibold">{conversionRate}%</div>
                        <div className="text-xs text-muted-foreground">Conv. Rate</div>
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
