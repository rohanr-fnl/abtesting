"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip } from "recharts"

const data = [
  { date: "Dec 1", conversions: 2400, visitors: 18000 },
  { date: "Dec 5", conversions: 2800, visitors: 19500 },
  { date: "Dec 10", conversions: 3200, visitors: 21000 },
  { date: "Dec 15", conversions: 3800, visitors: 23500 },
  { date: "Dec 20", conversions: 4200, visitors: 26000 },
  { date: "Dec 24", conversions: 4800, visitors: 28500 },
]

export function ConversionChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Conversion Trends</CardTitle>
        <CardDescription>Overall conversion performance this month</CardDescription>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorConversions" x1="0" y1="0" x2="0" y2="1">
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
              dataKey="conversions"
              stroke="hsl(var(--primary))"
              fillOpacity={1}
              fill="url(#colorConversions)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}
