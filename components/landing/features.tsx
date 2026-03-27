import { Zap, BarChart3, Code2, Shield, Globe, Workflow, Layers, Target } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Zero Flicker Rendering",
    description: "Edge middleware assigns variants before page load. Your users never see content flash.",
  },
  {
    icon: BarChart3,
    title: "Real-time Analytics",
    description: "Track conversions, funnel metrics, and statistical significance with live dashboards.",
  },
  {
    icon: Code2,
    title: "Developer-first SDK",
    description: "Simple JavaScript SDK with TypeScript support. Integrate in minutes, not days.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "SOC 2 compliant, role-based access control, and complete audit trails.",
  },
  {
    icon: Globe,
    title: "Global Edge Network",
    description: "Deployed to 300+ edge locations worldwide for sub-50ms latency everywhere.",
  },
  {
    icon: Workflow,
    title: "Sequential Workflows",
    description: "Chain experiments together with dependency rules and guardrail metrics.",
  },
  {
    icon: Layers,
    title: "Multi-variate Testing",
    description: "Test multiple variables simultaneously with automatic interaction detection.",
  },
  {
    icon: Target,
    title: "Advanced Targeting",
    description: "Segment users by device, location, behavior, or custom attributes.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
            Everything you need to run experiments at scale
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Built for modern web applications with edge-first architecture and developer experience in mind.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                <feature.icon className="h-5 w-5" />
              </div>
              <h3 className="mb-2 font-semibold">{feature.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
