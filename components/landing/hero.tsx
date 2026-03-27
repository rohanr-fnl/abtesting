import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 lg:pt-40 lg:pb-32">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-mesh" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] gradient-radial" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5 text-sm">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="text-muted-foreground">Now with Edge Runtime support</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
              Ship <span className="text-primary">experiments</span> that work.
            </h1>

            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-xl">
              Enterprise-grade A/B testing and feature flags with zero flicker. Make data-driven decisions faster with
              real-time analytics and edge-first architecture.
            </p>

            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Start for free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/demo">Request a demo</Link>
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="mt-12 flex flex-wrap items-center gap-6 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Zap className="h-4 w-4 text-primary" />
                <span>{"<"}50ms latency</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-primary" />
                <span>SOC 2 compliant</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-foreground">99.99%</span>
                <span>uptime SLA</span>
              </div>
            </div>
          </div>

          {/* Right Content - Product Preview */}
          <div className="relative lg:ml-8">
            <div className="animate-float">
              <div className="rounded-xl border border-border bg-card p-1 shadow-2xl shadow-primary/10">
                <div className="rounded-lg bg-secondary/50 p-4">
                  {/* Mini dashboard preview */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className="h-3 w-3 rounded-full bg-red-500" />
                      <div className="h-3 w-3 rounded-full bg-yellow-500" />
                      <div className="h-3 w-3 rounded-full bg-green-500" />
                    </div>
                    <span className="text-xs text-muted-foreground font-mono">experiments/checkout-cta</span>
                  </div>

                  {/* Experiment card */}
                  <div className="space-y-3">
                    <div className="rounded-lg bg-card border border-border p-4">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm font-medium">Checkout Button Test</span>
                        <span className="inline-flex items-center rounded-full bg-success/20 px-2 py-0.5 text-xs font-medium text-success">
                          Running
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <div className="rounded-md bg-secondary/50 p-3">
                          <div className="text-xs text-muted-foreground mb-1">Variant A</div>
                          <div className="text-2xl font-bold">15.2%</div>
                          <div className="text-xs text-muted-foreground">Conversion</div>
                        </div>
                        <div className="rounded-md bg-primary/10 border border-primary/30 p-3">
                          <div className="text-xs text-primary mb-1">Variant B</div>
                          <div className="text-2xl font-bold text-primary">18.7%</div>
                          <div className="text-xs text-muted-foreground">Conversion</div>
                        </div>
                      </div>
                      <div className="mt-3 flex items-center gap-2">
                        <div className="h-2 flex-1 rounded-full bg-secondary overflow-hidden">
                          <div className="h-full w-[62%] rounded-full bg-primary" />
                        </div>
                        <span className="text-xs text-muted-foreground">94% confidence</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stats */}
            <div
              className="absolute -left-4 bottom-8 rounded-lg border border-border bg-card p-3 shadow-lg animate-float"
              style={{ animationDelay: "1s" }}
            >
              <div className="text-xs text-muted-foreground">Daily Events</div>
              <div className="text-xl font-bold">2.4M</div>
            </div>
            <div
              className="absolute -right-4 top-16 rounded-lg border border-border bg-card p-3 shadow-lg animate-float"
              style={{ animationDelay: "2s" }}
            >
              <div className="text-xs text-muted-foreground">Active Tests</div>
              <div className="text-xl font-bold text-primary">127</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
