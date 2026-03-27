import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function CTA() {
  return (
    <section className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-card">
          <div className="absolute inset-0 gradient-mesh opacity-50" />
          <div className="relative px-8 py-16 text-center sm:px-16 lg:py-24">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Ready to ship better experiments?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              Join thousands of teams using AuraSense to make data-driven decisions. Start your free trial today—no
              credit card required.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Start for free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="/demo">Schedule a demo</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
