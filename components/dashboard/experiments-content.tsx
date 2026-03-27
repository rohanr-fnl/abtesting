"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Filter, MoreHorizontal, Play, Pause, Archive, Copy, Trash2, TrendingUp } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const experiments = [
  {
    id: "1",
    name: "Checkout CTA Color",
    description: "Testing green vs blue checkout button",
    status: "running",
    variants: 2,
    traffic: 50,
    conversion: { control: 12.4, variant: 15.8 },
    confidence: 94,
    visitors: 15420,
    created: "Dec 22, 2025",
    updatedAt: "2 hours ago",
  },
  {
    id: "2",
    name: "Pricing Page Layout",
    description: "New pricing page with feature comparison table",
    status: "running",
    variants: 3,
    traffic: 30,
    conversion: { control: 8.2, variant: 11.1 },
    confidence: 87,
    visitors: 8320,
    created: "Dec 19, 2025",
    updatedAt: "5 hours ago",
  },
  {
    id: "3",
    name: "Onboarding Flow V2",
    description: "Simplified onboarding with progressive disclosure",
    status: "draft",
    variants: 2,
    traffic: 0,
    conversion: { control: 0, variant: 0 },
    confidence: 0,
    visitors: 0,
    created: "Dec 23, 2025",
    updatedAt: "1 day ago",
  },
  {
    id: "4",
    name: "Homepage Hero Test",
    description: "New hero section with video background",
    status: "completed",
    variants: 2,
    traffic: 100,
    conversion: { control: 5.6, variant: 7.2 },
    confidence: 99,
    visitors: 45200,
    created: "Dec 10, 2025",
    updatedAt: "2 weeks ago",
  },
  {
    id: "5",
    name: "Navigation Redesign",
    description: "Sticky navigation with mega menu",
    status: "paused",
    variants: 2,
    traffic: 20,
    conversion: { control: 3.2, variant: 3.5 },
    confidence: 42,
    visitors: 2100,
    created: "Dec 15, 2025",
    updatedAt: "3 days ago",
  },
  {
    id: "6",
    name: "Email Capture Modal",
    description: "Exit intent popup for newsletter signup",
    status: "running",
    variants: 2,
    traffic: 25,
    conversion: { control: 2.1, variant: 3.8 },
    confidence: 91,
    visitors: 12800,
    created: "Dec 18, 2025",
    updatedAt: "1 hour ago",
  },
]

const statusColors = {
  running: "bg-success/20 text-success border-success/30",
  draft: "bg-muted text-muted-foreground border-border",
  completed: "bg-primary/20 text-primary border-primary/30",
  paused: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
}

export function ExperimentsContent() {
  const [filter, setFilter] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const router = useRouter()

  const filteredExperiments = experiments.filter((exp) => {
    const matchesFilter = filter === "all" || exp.status === filter
    const matchesSearch =
      exp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      exp.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Experiments</h1>
          <p className="text-muted-foreground">Create and manage A/B tests</p>
        </div>
        <Button onClick={() => router.push("/dashboard/experiments/new")}>
          <Plus className="mr-2 h-4 w-4" />
          New Experiment
        </Button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={filter} onValueChange={setFilter}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="running">Running</TabsTrigger>
            <TabsTrigger value="draft">Draft</TabsTrigger>
            <TabsTrigger value="paused">Paused</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search experiments..."
              className="pl-9 w-64"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Sort by name</DropdownMenuItem>
              <DropdownMenuItem>Sort by date</DropdownMenuItem>
              <DropdownMenuItem>Sort by confidence</DropdownMenuItem>
              <DropdownMenuItem>Sort by traffic</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Experiments List */}
      <div className="space-y-4">
        {filteredExperiments.map((experiment) => (
          <div
            key={experiment.id}
            className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <Link
                    href={`/dashboard/experiments/${experiment.id}`}
                    className="text-lg font-semibold hover:text-primary transition-colors"
                  >
                    {experiment.name}
                  </Link>
                  <Badge variant="outline" className={statusColors[experiment.status as keyof typeof statusColors]}>
                    {experiment.status}
                  </Badge>
                </div>
                <p className="mt-1 text-sm text-muted-foreground">{experiment.description}</p>

                <div className="mt-4 flex flex-wrap items-center gap-6 text-sm">
                  <div>
                    <span className="text-muted-foreground">Variants: </span>
                    <span className="font-medium">{experiment.variants}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Traffic: </span>
                    <span className="font-medium">{experiment.traffic}%</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Visitors: </span>
                    <span className="font-medium">{experiment.visitors.toLocaleString()}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Created: </span>
                    <span className="font-medium">{experiment.created}</span>
                  </div>
                </div>
              </div>

              {/* Results */}
              {(experiment.status === "running" || experiment.status === "completed") && (
                <div className="flex items-center gap-8 mr-4">
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Control</div>
                    <div className="text-xl font-bold">{experiment.conversion.control}%</div>
                  </div>
                  <div className="flex flex-col items-center">
                    <TrendingUp className="h-4 w-4 text-success mb-1" />
                    <div className="text-sm font-medium text-success">
                      +{((experiment.conversion.variant / experiment.conversion.control - 1) * 100).toFixed(1)}%
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-sm text-muted-foreground">Variant</div>
                    <div className="text-xl font-bold text-primary">{experiment.conversion.variant}%</div>
                  </div>
                  <div className="text-center border-l border-border pl-6">
                    <div className="text-sm text-muted-foreground">Confidence</div>
                    <div className="text-xl font-bold">{experiment.confidence}%</div>
                  </div>
                </div>
              )}

              {/* Actions */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {experiment.status === "draft" && (
                    <DropdownMenuItem>
                      <Play className="mr-2 h-4 w-4" />
                      Start Experiment
                    </DropdownMenuItem>
                  )}
                  {experiment.status === "running" && (
                    <DropdownMenuItem>
                      <Pause className="mr-2 h-4 w-4" />
                      Pause Experiment
                    </DropdownMenuItem>
                  )}
                  {experiment.status === "paused" && (
                    <DropdownMenuItem>
                      <Play className="mr-2 h-4 w-4" />
                      Resume Experiment
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>
                    <Copy className="mr-2 h-4 w-4" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Archive className="mr-2 h-4 w-4" />
                    Archive
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Progress bar for running experiments */}
            {experiment.status === "running" && (
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Progress to statistical significance</span>
                  <span className="font-medium">{experiment.confidence}%</span>
                </div>
                <div className="h-2 rounded-full bg-secondary overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${experiment.confidence}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
