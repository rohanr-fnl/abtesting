"use client"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, Tooltip } from "recharts"

const conversionData = [
  { date: "Mon", variantA: 12.4, variantB: 14.2 },
  { date: "Tue", variantA: 13.1, variantB: 15.8 },
  { date: "Wed", variantA: 12.8, variantB: 16.4 },
  { date: "Thu", variantA: 14.2, variantB: 17.1 },
  { date: "Fri", variantA: 13.5, variantB: 18.2 },
  { date: "Sat", variantA: 15.1, variantB: 18.9 },
  { date: "Sun", variantA: 14.8, variantB: 19.5 },
]

const funnelData = [
  { stage: "Page View", users: 10000 },
  { stage: "CTA Click", users: 4200 },
  { stage: "Checkout", users: 2100 },
  { stage: "Purchase", users: 1890 },
]

export function AnalyticsPreview() {
  return (
    <section id="analytics" className="py-20 lg:py-32 bg-secondary/20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Left - Content */}
          <div>
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Analytics that tell the whole story
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Go beyond simple A/B comparisons. Understand user behavior with funnel analysis, segment breakdowns, and
              statistical confidence scores that help you make decisions faster.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">1</span>
                </div>
                <div>
                  <h4 className="font-medium">Statistical Significance</h4>
                  <p className="text-sm text-muted-foreground">
                    Know exactly when you have enough data to declare a winner.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">2</span>
                </div>
                <div>
                  <h4 className="font-medium">Segment Analysis</h4>
                  <p className="text-sm text-muted-foreground">
                    Break down results by device, geography, user cohorts, and more.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-sm font-bold text-primary">3</span>
                </div>
                <div>
                  <h4 className="font-medium">Funnel Visualization</h4>
                  <p className="text-sm text-muted-foreground">
                    Track users through your conversion funnel step by step.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Charts */}
          <div className="rounded-xl border border-border bg-card shadow-xl">
            <Tabs defaultValue="conversion" className="w-full">
              <div className="border-b border-border px-4 py-3">
                <TabsList className="grid w-full grid-cols-2 max-w-xs">
                  <TabsTrigger value="conversion">Conversion</TabsTrigger>
                  <TabsTrigger value="funnel">Funnel</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="conversion" className="p-4">
                <div className="mb-4 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Conversion Rate Over Time</p>
                    <p className="text-2xl font-bold">
                      +23.5% <span className="text-sm font-normal text-success">lift</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-muted-foreground" />
                      <span className="text-muted-foreground">Control</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-primary" />
                      <span className="text-muted-foreground">Variant</span>
                    </div>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <AreaChart data={conversionData}>
                    <defs>
                      <linearGradient id="colorA" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="hsl(var(--muted-foreground))" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="colorB" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="date" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <YAxis tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="variantA"
                      stroke="hsl(var(--muted-foreground))"
                      fillOpacity={1}
                      fill="url(#colorA)"
                    />
                    <Area
                      type="monotone"
                      dataKey="variantB"
                      stroke="hsl(var(--primary))"
                      fillOpacity={1}
                      fill="url(#colorB)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </TabsContent>

              <TabsContent value="funnel" className="p-4">
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground">Checkout Funnel Analysis</p>
                  <p className="text-2xl font-bold">
                    18.9% <span className="text-sm font-normal text-muted-foreground">overall conversion</span>
                  </p>
                </div>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={funnelData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis type="number" tick={{ fill: "hsl(var(--muted-foreground))", fontSize: 12 }} />
                    <YAxis
                      dataKey="stage"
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
                    <Bar dataKey="users" fill="hsl(var(--primary))" radius={[0, 4, 4, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  )
}
