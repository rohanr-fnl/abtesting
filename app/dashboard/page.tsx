import { StatsCards } from "@/components/dashboard/stats-cards"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { ConversionChart } from "@/components/dashboard/conversion-chart"
import { ProjectsOverview } from "@/components/dashboard/projects-overview"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Overview of your projects and experiments</p>
      </div>

      <StatsCards />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <ConversionChart />
        </div>
        <ActivityFeed />
      </div>

      <ProjectsOverview />
    </div>
  )
}
