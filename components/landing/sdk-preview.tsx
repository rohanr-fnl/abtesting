"use client"

import { Button } from "@/components/ui/button"
import { Check, Copy } from "lucide-react"
import { useState } from "react"

const codeExample = `import { AuraSense } from '@aurasense/sdk';

const client = new AuraSense({
  projectId: 'your-project-id',
  environment: 'production'
});

// Get variant for a user
const variant = await client.getVariant({
  experimentKey: 'checkout-cta',
  userId: user.id,
  attributes: {
    plan: user.plan,
    country: user.country
  }
});

// Track conversion event
await client.track({
  event: 'purchase_completed',
  userId: user.id,
  properties: {
    value: cart.total,
    currency: 'USD'
  }
});`

export function SdkPreview() {
  const [copied, setCopied] = useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(codeExample)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="sdk" className="py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Code Preview */}
          <div className="order-2 lg:order-1">
            <div className="rounded-xl border border-border bg-card overflow-hidden shadow-xl">
              <div className="flex items-center justify-between border-b border-border px-4 py-3 bg-secondary/50">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                </div>
                <span className="text-xs font-mono text-muted-foreground">experiment.ts</span>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={handleCopy}>
                  {copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
              <pre className="overflow-x-auto p-4 text-sm">
                <code className="font-mono text-muted-foreground">
                  {codeExample.split("\n").map((line, i) => (
                    <div key={i} className="flex">
                      <span className="w-8 shrink-0 text-muted-foreground/50 select-none">{i + 1}</span>
                      <span
                        dangerouslySetInnerHTML={{
                          __html: line
                            .replace(/(import|from|const|await|process)/g, '<span class="text-primary">$1</span>')
                            .replace(/('.*?')/g, '<span class="text-success">$1</span>')
                            .replace(/(\/\/.*)/g, '<span class="text-muted-foreground/70">$1</span>'),
                        }}
                      />
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-balance">
              Integrate in minutes, not days
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Our lightweight SDK works with any JavaScript framework. TypeScript support, tree-shakeable bundles, and
              comprehensive documentation get you shipping experiments fast.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "Fully typed TypeScript SDK",
                "Works with React, Next.js, Vue, and more",
                "Automatic retry and offline support",
                "Edge runtime compatible",
                "Less than 5kb gzipped",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full bg-success/20 flex items-center justify-center">
                    <Check className="h-3 w-3 text-success" />
                  </div>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild>
                <a href="/docs/sdk">View Documentation</a>
              </Button>
              <Button variant="outline" asChild>
                <a href="https://github.com" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
