import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Code2, BarChart3, Shield } from "lucide-react"
import Link from "next/link"

export default function DocsPage() {
  return (
    <div className="space-y-12">
      {/* Hero */}
      <div>
        <h1 className="text-4xl font-bold tracking-tight">AuraSense Documentation</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          Learn how to integrate AuraSense into your application for powerful A/B testing and feature flag management.
        </p>
      </div>

      {/* Quick Links */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Quickstart</h3>
                <p className="text-sm text-muted-foreground">Get up and running in 5 minutes</p>
              </div>
            </div>
            <Button variant="ghost" className="mt-4 w-full justify-between" asChild>
              <Link href="/docs/quickstart">
                Get Started
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Code2 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">SDK Reference</h3>
                <p className="text-sm text-muted-foreground">Complete API documentation</p>
              </div>
            </div>
            <Button variant="ghost" className="mt-4 w-full justify-between" asChild>
              <Link href="/docs/sdk">
                View SDK Docs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <BarChart3 className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Analytics</h3>
                <p className="text-sm text-muted-foreground">Event tracking and reporting</p>
              </div>
            </div>
            <Button variant="ghost" className="mt-4 w-full justify-between" asChild>
              <Link href="/docs/sdk/tracking">
                Learn More
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card className="transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Shield className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold">Security</h3>
                <p className="text-sm text-muted-foreground">API authentication and best practices</p>
              </div>
            </div>
            <Button variant="ghost" className="mt-4 w-full justify-between" asChild>
              <Link href="/docs/api/authentication">
                View Security Docs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Overview */}
      <div className="prose prose-invert max-w-none">
        <h2>Overview</h2>
        <p>
          AuraSense provides a comprehensive platform for running A/B tests and managing feature flags across your
          applications. Our edge-first architecture ensures zero-flicker experiences while providing real-time analytics
          and statistical significance testing.
        </p>

        <h3>Key Features</h3>
        <ul>
          <li>
            <strong>Zero-Flicker Rendering</strong> - Variant assignment happens at the edge before your page loads
          </li>
          <li>
            <strong>Deterministic Bucketing</strong> - Users always see the same variant for consistent experiences
          </li>
          <li>
            <strong>Real-time Analytics</strong> - Track conversions and view statistical significance as data comes in
          </li>
          <li>
            <strong>Feature Flags</strong> - Control feature rollouts with targeting rules and gradual releases
          </li>
          <li>
            <strong>Developer-First SDK</strong> - Simple, type-safe integration with any JavaScript framework
          </li>
        </ul>

        <h3>Architecture</h3>
        <p>
          AuraSense uses a distributed architecture optimized for performance and reliability. When a user visits your
          application, the SDK fetches their variant assignment from our edge network, ensuring sub-50ms latency
          worldwide.
        </p>

        <pre className="bg-secondary rounded-lg p-4">
          <code>{`Request → Edge Middleware → Variant Assignment → Cookie/Header → Page Render
                    ↓
           Event Tracking → Analytics Pipeline → Dashboard`}</code>
        </pre>
      </div>
    </div>
  )
}
