"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Check, Copy, CheckCircle } from "lucide-react"

const steps = [
  {
    title: "Install the SDK",
    description: "Add the AuraSense SDK to your project",
    code: "npm install @aurasense/sdk",
  },
  {
    title: "Get your Project ID",
    description: "Find your project ID from the dashboard settings",
    code: `// Get this from Dashboard > Settings
const PROJECT_ID = 'your-project-id';`,
  },
  {
    title: "Initialize the SDK",
    description: "Set up the SDK in your application",
    code: `import { AuraSense } from '@aurasense/sdk';

const aurasense = new AuraSense({
  projectId: 'your-project-id',
  environment: 'production',
});`,
  },
  {
    title: "Get your first variant",
    description: "Fetch a variant assignment for a user",
    code: `const variant = await aurasense.getVariant({
  experimentKey: 'my-first-experiment',
  userId: 'user-123',
});

console.log('User assigned to:', variant.name);`,
  },
  {
    title: "Track conversions",
    description: "Record when users complete goals",
    code: `await aurasense.track({
  event: 'purchase_completed',
  userId: 'user-123',
  properties: {
    value: 99.99,
  },
});`,
  },
]

export default function QuickstartPage() {
  const [copied, setCopied] = useState<number | null>(null)

  const copyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code)
    setCopied(index)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">Quickstart</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Get up and running with AuraSense in under 5 minutes. Follow these steps to start your first A/B test.
        </p>
      </div>

      <div className="space-y-8">
        {steps.map((step, index) => (
          <div key={index} className="relative pl-10">
            {/* Step number */}
            <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              {index + 1}
            </div>

            {/* Connector line */}
            {index < steps.length - 1 && (
              <div className="absolute left-[15px] top-8 h-[calc(100%+16px)] w-[2px] bg-border" />
            )}

            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-semibold">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>

              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8"
                  onClick={() => copyCode(step.code, index)}
                >
                  {copied === index ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                </Button>
                <pre className="bg-secondary rounded-lg p-4 overflow-x-auto">
                  <code className="text-sm font-mono">{step.code}</code>
                </pre>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Success */}
      <div className="rounded-xl border border-success/30 bg-success/5 p-6">
        <div className="flex items-start gap-4">
          <CheckCircle className="h-6 w-6 text-success mt-0.5" />
          <div>
            <h3 className="font-semibold text-lg">You are all set!</h3>
            <p className="text-muted-foreground mt-1">
              Your first experiment is now running. Head to the dashboard to monitor results and see your analytics in
              real-time.
            </p>
            <div className="mt-4 flex gap-3">
              <Button asChild>
                <a href="/dashboard">Go to Dashboard</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="/docs/sdk">Read Full Documentation</a>
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Next Steps */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold">Next Steps</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            { title: "Edge Middleware", description: "Zero-flicker variant assignment", href: "/docs/guides/edge" },
            { title: "Feature Flags", description: "Gradual rollouts and targeting", href: "/docs/sdk/feature-flags" },
            { title: "Analytics", description: "Deep-dive into your results", href: "/dashboard/analytics" },
            { title: "React Integration", description: "Hooks and components", href: "/docs/guides/react" },
          ].map((item) => (
            <a
              key={item.title}
              href={item.href}
              className="block rounded-lg border border-border p-4 transition-colors hover:border-primary/50 hover:bg-secondary/50"
            >
              <h4 className="font-semibold">{item.title}</h4>
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}
