import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Beaker, Flag, Users, FolderKanban } from "lucide-react"
import { mockProjects, mockExperiments, mockFeatureFlags } from "@/lib/mock-data"

export function StatsCards() {
  const totalProjects = mockProjects.length
  const activeExperiments = mockExperiments.filter((e) => e.status === "running").length
  const totalFlags = mockFeatureFlags.length
  const totalVisitors = mockProjects.reduce((acc, p) => acc + p.totalVisitors, 0)

  const stats = [
    {
      title: "Total Projects",
      value: String(totalProjects),
      change: "+1",
      trend: "up" as const,
      icon: FolderKanban,
    },
    {
      title: "Active Experiments",
      value: String(activeExperiments),
      change: "+2",
      trend: "up" as const,
      icon: Beaker,
    },
    {
      title: "Feature Flags",
      value: String(totalFlags),
      change: "+3",
      trend: "up" as const,
      icon: Flag,
    },
    {
      title: "Total Visitors",
      value: `${(totalVisitors / 1000).toFixed(0)}k`,
      change: "+18%",
      trend: "up" as const,
      icon: Users,
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <div className="flex items-center gap-1 text-xs">
              {stat.trend === "up" ? (
                <TrendingUp className="h-3 w-3 text-green-500" />
              ) : (
                <TrendingDown className="h-3 w-3 text-destructive" />
              )}
              <span className={stat.trend === "up" ? "text-green-500" : "text-destructive"}>{stat.change}</span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
