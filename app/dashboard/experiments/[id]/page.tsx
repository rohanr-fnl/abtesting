"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, Pause, MoreHorizontal, TrendingUp, Users, Target, Clock, CheckCircle } from "lucide-react"
import Link from "next/link"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"

const conversionData = [
  { date: "Dec 18", control: 12.1, variant: 13.8 },
  { date: "Dec 19", control: 12.4, variant: 14.5 },
  { date: "Dec 20", control: 12.2, variant: 15.2 },
  { date: "Dec 21", control: 12.8, variant: 15.6 },
  { date: "Dec 22", control: 12.4, variant: 15.8 },
  { date: "Dec 23", control: 12.6, variant: 16.1 },
  { date: "Dec 24", control: 12.4, variant: 15.8 },
]

const deviceData = [
  { device: "Desktop", control: 14.2, variant: 17.8 },
  { device: "Mobile", control: 10.1, variant: 13.2 },
  { device: "Tablet", control: 11.5, variant: 14.9 },
]

const trafficData = [
  { name: "Control", value: 50, color: "hsl(var(--muted-foreground))" },
  { name: "Variant B", value: 50, color: "hsl(var(--primary))" },
]

export default function ExperimentDetailPage() {
  const params = useParams()
  const id = params.id as string
  const [activeTab, setActiveTab] = useState("overview")

  // Mock experiment data
  const experiment = {
    id: id,
    name: "Checkout CTA Color",
    description: "Testing green vs blue checkout button to increase conversion rate",
    status: "running",
    key: "checkout-cta-color",
    created: "December 22, 2025",
    startedAt: "December 22, 2025 at 2:30 PM",
    traffic: 50,
    visitors: 15420,
    conversions: 2158,
    confidence: 94,
    variants: [
      { id: "control", name: "Control", weight: 50, visitors: 7710, conversions: 956, rate: 12.4 },
      { id: "variant-b", name: "Variant B", weight: 50, visitors: 7710, conversions: 1218, rate: 15.8 },
    ],
    lift: 27.4,
    pValue: 0.023,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/dashboard/experiments">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-3xl font-bold tracking-tight">{experiment.name}</h1>
              <Badge variant="outline" className="bg-success/20 text-success border-success/30">
                {experiment.status}
              </Badge>
            </div>
            <p className="text-muted-foreground mt-1">{experiment.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline">
            <Pause className="mr-2 h-4 w-4" />
            Pause
          </Button>
          <Button>
            <CheckCircle className="mr-2 h-4 w-4" />
            Declare Winner
          </Button>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Users className="h-4 w-4" />
              Total Visitors
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{experiment.visitors.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+1,234 today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="h-4 w-4" />
              Conversions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{experiment.conversions.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">+187 today</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="h-4 w-4" />
              Lift
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-success">+{experiment.lift}%</div>
            <p className="text-xs text-muted-foreground">Variant B vs Control</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Confidence
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{experiment.confidence}%</div>
            <Progress value={experiment.confidence} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="variants">Variants</TabsTrigger>
          <TabsTrigger value="segments">Segments</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6 mt-6">
          {/* Conversion Over Time */}
          <Card>
            <CardHeader>
              <CardTitle>Conversion Rate Over Time</CardTitle>
              <CardDescription>Daily conversion rate comparison between variants</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={conversionData}>
                  <defs>
                    <linearGradient id="colorControl" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorVariant" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="date" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} domain={[10, 20]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="control"
                    stroke="hsl(var(--muted-foreground))"
                    fillOpacity={1}
                    fill="url(#colorControl)"
                    name="Control"
                  />
                  <Area
                    type="monotone"
                    dataKey="variant"
                    stroke="hsl(var(--primary))"
                    fillOpacity={1}
                    fill="url(#colorVariant)"
                    name="Variant B"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Variant Comparison */}
          <div className="grid gap-6 lg:grid-cols-2">
            {experiment.variants.map((variant, index) => (
              <Card key={variant.id} className={index === 1 ? "border-primary/50" : ""}>
                <CardHeader className="flex flex-row items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`h-3 w-3 rounded-full ${index === 0 ? "bg-muted-foreground" : "bg-primary"}`} />
                    <div>
                      <CardTitle className="text-lg">{variant.name}</CardTitle>
                      <CardDescription>{variant.weight}% traffic</CardDescription>
                    </div>
                  </div>
                  {index === 1 && <Badge className="bg-success/20 text-success border-success/30">Leading</Badge>}
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold">{variant.visitors.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Visitors</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold">{variant.conversions.toLocaleString()}</div>
                      <div className="text-sm text-muted-foreground">Conversions</div>
                    </div>
                    <div>
                      <div className={`text-2xl font-bold ${index === 1 ? "text-primary" : ""}`}>{variant.rate}%</div>
                      <div className="text-sm text-muted-foreground">Conv. Rate</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Statistical Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Statistical Summary</CardTitle>
              <CardDescription>Key metrics and significance testing results</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 md:grid-cols-3">
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">P-Value</div>
                  <div className="text-2xl font-bold">{experiment.pValue}</div>
                  <p className="text-xs text-success flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Below 0.05 threshold
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Confidence Level</div>
                  <div className="text-2xl font-bold">{experiment.confidence}%</div>
                  <p className="text-xs text-success flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Above 95% threshold
                  </p>
                </div>
                <div className="space-y-2">
                  <div className="text-sm text-muted-foreground">Sample Size</div>
                  <div className="text-2xl font-bold">{experiment.visitors.toLocaleString()}</div>
                  <p className="text-xs text-success flex items-center gap-1">
                    <CheckCircle className="h-3 w-3" />
                    Sufficient for detection
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="variants" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Variant Configuration</CardTitle>
              <CardDescription>Traffic distribution and variant settings</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-6 lg:grid-cols-2">
                <div>
                  <h4 className="font-medium mb-4">Traffic Distribution</h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <PieChart>
                      <Pie data={trafficData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                        {trafficData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="flex justify-center gap-6 mt-4">
                    {trafficData.map((entry) => (
                      <div key={entry.name} className="flex items-center gap-2">
                        <div className="h-3 w-3 rounded-full" style={{ backgroundColor: entry.color }} />
                        <span className="text-sm">
                          {entry.name}: {entry.value}%
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="font-medium mb-4">Variant Details</h4>
                  <div className="space-y-4">
                    {experiment.variants.map((variant, index) => (
                      <div
                        key={variant.id}
                        className="flex items-center justify-between p-4 rounded-lg bg-secondary/50"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`h-3 w-3 rounded-full ${index === 0 ? "bg-muted-foreground" : "bg-primary"}`}
                          />
                          <div>
                            <div className="font-medium">{variant.name}</div>
                            <div className="text-sm text-muted-foreground">{variant.weight}% traffic allocation</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{variant.rate}%</div>
                          <div className="text-sm text-muted-foreground">conversion</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="segments" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Performance by Device</CardTitle>
              <CardDescription>Conversion rate breakdown by device type</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={deviceData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                  <YAxis
                    dataKey="device"
                    type="category"
                    tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }}
                    width={80}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: "8px",
                    }}
                  />
                  <Bar dataKey="control" fill="hsl(var(--muted-foreground))" name="Control" radius={[0, 4, 4, 0]} />
                  <Bar dataKey="variant" fill="hsl(var(--primary))" name="Variant B" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Experiment Settings</CardTitle>
              <CardDescription>Configuration and metadata</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-sm text-muted-foreground">Experiment Key</div>
                  <div className="font-mono text-sm mt-1 p-2 bg-secondary rounded">{experiment.key}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Created</div>
                  <div className="mt-1">{experiment.created}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Started</div>
                  <div className="mt-1">{experiment.startedAt}</div>
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">Traffic Allocation</div>
                  <div className="mt-1">{experiment.traffic}%</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
