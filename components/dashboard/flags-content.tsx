"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Card, CardContent } from "@/components/ui/card"
import { Search, Plus, MoreHorizontal, Copy, Trash2, History, Users } from "lucide-react"

const flags = [
  {
    id: "1",
    key: "dark-mode-beta",
    name: "Dark Mode Beta",
    description: "Enable dark mode for beta testers",
    enabled: true,
    type: "boolean",
    targeting: "10% of users",
    environments: ["production", "staging"],
    updatedAt: "2 hours ago",
  },
  {
    id: "2",
    key: "new-checkout-flow",
    name: "New Checkout Flow",
    description: "Simplified checkout process with fewer steps",
    enabled: true,
    type: "boolean",
    targeting: "Premium users only",
    environments: ["production"],
    updatedAt: "1 day ago",
  },
  {
    id: "3",
    key: "ai-recommendations",
    name: "AI Recommendations",
    description: "ML-powered product recommendations",
    enabled: false,
    type: "boolean",
    targeting: "All users",
    environments: ["staging"],
    updatedAt: "3 days ago",
  },
  {
    id: "4",
    key: "pricing-tier-v2",
    name: "Pricing Tier V2",
    description: "New pricing structure with annual discounts",
    enabled: true,
    type: "json",
    targeting: "New signups",
    environments: ["production", "staging"],
    updatedAt: "5 days ago",
  },
  {
    id: "5",
    key: "maintenance-mode",
    name: "Maintenance Mode",
    description: "Show maintenance banner across the app",
    enabled: false,
    type: "boolean",
    targeting: "All users",
    environments: ["production"],
    updatedAt: "1 week ago",
  },
  {
    id: "6",
    key: "feature-x-rollout",
    name: "Feature X Rollout",
    description: "Gradual rollout of Feature X to all users",
    enabled: true,
    type: "percentage",
    targeting: "50% rollout",
    environments: ["production"],
    updatedAt: "2 days ago",
  },
]

export function FlagsContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [flagStates, setFlagStates] = useState<Record<string, boolean>>(
    Object.fromEntries(flags.map((f) => [f.id, f.enabled])),
  )

  const filteredFlags = flags.filter(
    (flag) =>
      flag.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      flag.key.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const toggleFlag = (id: string) => {
    setFlagStates((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Feature Flags</h1>
          <p className="text-muted-foreground">Control feature rollouts and configurations</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Flag
        </Button>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search flags..."
          className="pl-9"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      {/* Flags List */}
      <div className="space-y-4">
        {filteredFlags.map((flag) => (
          <Card
            key={flag.id}
            className={`transition-all ${flagStates[flag.id] ? "border-success/30" : "border-border"}`}
          >
            <CardContent className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <h3 className="font-semibold">{flag.name}</h3>
                    <Badge variant="outline" className={flagStates[flag.id] ? "bg-success/20 text-success" : ""}>
                      {flagStates[flag.id] ? "Enabled" : "Disabled"}
                    </Badge>
                    <Badge variant="secondary">{flag.type}</Badge>
                  </div>
                  <code className="text-sm text-muted-foreground font-mono">{flag.key}</code>
                  <p className="mt-2 text-sm text-muted-foreground">{flag.description}</p>

                  <div className="mt-4 flex flex-wrap items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Users className="h-4 w-4" />
                      <span>{flag.targeting}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {flag.environments.map((env) => (
                        <Badge key={env} variant="outline" className="text-xs">
                          {env}
                        </Badge>
                      ))}
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <History className="h-4 w-4" />
                      <span>Updated {flag.updatedAt}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <Switch checked={flagStates[flag.id]} onCheckedChange={() => toggleFlag(flag.id)} />

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Copy className="mr-2 h-4 w-4" />
                        Copy Key
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <History className="mr-2 h-4 w-4" />
                        View History
                      </DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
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
    </div>
  )
}
