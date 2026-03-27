import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Beaker, Flag, Play, Pause, CheckCircle } from "lucide-react"

const activities = [
  {
    id: "1",
    type: "experiment_started",
    user: "John D.",
    action: "started experiment",
    target: "Checkout CTA Color",
    time: "2 minutes ago",
    icon: Play,
    color: "text-success",
  },
  {
    id: "2",
    type: "flag_created",
    user: "Sarah M.",
    action: "created flag",
    target: "dark-mode-beta",
    time: "1 hour ago",
    icon: Flag,
    color: "text-primary",
  },
  {
    id: "3",
    type: "experiment_completed",
    user: "System",
    action: "completed experiment",
    target: "Homepage Hero Test",
    time: "3 hours ago",
    icon: CheckCircle,
    color: "text-success",
  },
  {
    id: "4",
    type: "experiment_paused",
    user: "Mike R.",
    action: "paused experiment",
    target: "Navigation Redesign",
    time: "5 hours ago",
    icon: Pause,
    color: "text-yellow-500",
  },
  {
    id: "5",
    type: "experiment_created",
    user: "Emma L.",
    action: "created experiment",
    target: "Pricing Page Layout",
    time: "1 day ago",
    icon: Beaker,
    color: "text-primary",
  },
]

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Activity</CardTitle>
        <CardDescription>Recent changes across your workspace</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary">
                <activity.icon className={`h-4 w-4 ${activity.color}`} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm">
                  <span className="font-medium">{activity.user}</span>
                  <span className="text-muted-foreground"> {activity.action} </span>
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
