"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Check, Copy } from "lucide-react"

const installCode = {
  npm: "npm install @aurasense/sdk",
  yarn: "yarn add @aurasense/sdk",
  pnpm: "pnpm add @aurasense/sdk",
}

const initCode = `import { AuraSense } from '@aurasense/sdk';

// Initialize the SDK
const aurasense = new AuraSense({
  projectId: 'your-project-id',
  environment: 'production',
  // Optional: Enable debug mode for development
  debug: process.env.NODE_ENV === 'development',
});

export default aurasense;`

const experimentCode = `// Get a user's variant for an experiment
const variant = await aurasense.getVariant({
  experimentKey: 'checkout-cta',
  userId: user.id,
  // Optional: Add user attributes for targeting
  attributes: {
    plan: user.plan,
    country: user.country,
    signupDate: user.createdAt,
  },
});

// variant.name will be 'control', 'variant-b', etc.
// variant.key is the experiment key
// variant.payload contains any custom JSON data

if (variant.name === 'variant-b') {
  // Show the variant experience
  showNewCheckoutButton();
} else {
  // Show the control experience
  showOriginalCheckoutButton();
}`

const trackingCode = `// Track a conversion event
await aurasense.track({
  event: 'purchase_completed',
  userId: user.id,
  properties: {
    value: cart.total,
    currency: 'USD',
    items: cart.items.length,
  },
});

// Track a simple event
await aurasense.track({
  event: 'button_clicked',
  userId: user.id,
});

// Track with experiment context
await aurasense.track({
  event: 'signup_completed',
  userId: user.id,
  experimentKey: 'onboarding-flow',
});`

const featureFlagCode = `// Check if a feature flag is enabled
const isEnabled = await aurasense.isFeatureEnabled({
  flagKey: 'dark-mode-beta',
  userId: user.id,
  defaultValue: false,
});

if (isEnabled) {
  enableDarkMode();
}

// Get a feature flag value (for multi-variant flags)
const config = await aurasense.getFeatureValue({
  flagKey: 'pricing-tier-config',
  userId: user.id,
  defaultValue: { showAnnual: false },
});`

export default function SdkPage() {
  const [copied, setCopied] = useState<string | null>(null)

  const copyCode = (code: string, key: string) => {
    navigator.clipboard.writeText(code)
    setCopied(key)
    setTimeout(() => setCopied(null), 2000)
  }

  const CodeBlock = ({ code, id }: { code: string; id: string }) => (
    <div className="relative">
      <Button variant="ghost" size="icon" className="absolute top-2 right-2 h-8 w-8" onClick={() => copyCode(code, id)}>
        {copied === id ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
      </Button>
      <pre className="bg-secondary rounded-lg p-4 overflow-x-auto">
        <code className="text-sm font-mono">{code}</code>
      </pre>
    </div>
  )

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-4xl font-bold tracking-tight">SDK Reference</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Complete guide to integrating the AuraSense SDK into your application.
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Installation</h2>
        <p className="text-muted-foreground">Install the AuraSense SDK using your preferred package manager:</p>

        <Tabs defaultValue="npm" className="w-full">
          <TabsList>
            <TabsTrigger value="npm">npm</TabsTrigger>
            <TabsTrigger value="yarn">yarn</TabsTrigger>
            <TabsTrigger value="pnpm">pnpm</TabsTrigger>
          </TabsList>
          {Object.entries(installCode).map(([key, code]) => (
            <TabsContent key={key} value={key}>
              <CodeBlock code={code} id={`install-${key}`} />
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Initialization */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Initialization</h2>
        <p className="text-muted-foreground">Initialize the SDK once at the start of your application:</p>
        <CodeBlock code={initCode} id="init" />

        <div className="rounded-lg border border-primary/20 bg-primary/5 p-4">
          <p className="text-sm">
            <strong>Note:</strong> Get your project ID from the dashboard settings. The SDK is open to use and does not
            require authentication for client-side usage.
          </p>
        </div>
      </section>

      {/* Experiments */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Experiments</h2>
        <p className="text-muted-foreground">
          Get variant assignments for A/B tests. The SDK uses deterministic bucketing to ensure users always see the
          same variant.
        </p>
        <CodeBlock code={experimentCode} id="experiment" />

        <h3 className="text-lg font-semibold mt-6">Variant Object</h3>
        <div className="rounded-lg bg-secondary p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2">Property</th>
                <th className="text-left py-2">Type</th>
                <th className="text-left py-2">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2 font-mono">name</td>
                <td className="py-2">string</td>
                <td className="py-2">Variant identifier (e.g., control, variant-b)</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 font-mono">key</td>
                <td className="py-2">string</td>
                <td className="py-2">Experiment key</td>
              </tr>
              <tr>
                <td className="py-2 font-mono">payload</td>
                <td className="py-2">object | null</td>
                <td className="py-2">Custom JSON data for this variant</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Feature Flags */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Feature Flags</h2>
        <p className="text-muted-foreground">
          Check feature flag status and retrieve configuration values for gradual rollouts.
        </p>
        <CodeBlock code={featureFlagCode} id="flags" />
      </section>

      {/* Event Tracking */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Event Tracking</h2>
        <p className="text-muted-foreground">Track user events to measure conversion rates and experiment success.</p>
        <CodeBlock code={trackingCode} id="tracking" />

        <h3 className="text-lg font-semibold mt-6">Track Options</h3>
        <div className="rounded-lg bg-secondary p-4">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2">Property</th>
                <th className="text-left py-2">Type</th>
                <th className="text-left py-2">Required</th>
                <th className="text-left py-2">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                <td className="py-2 font-mono">event</td>
                <td className="py-2">string</td>
                <td className="py-2">Yes</td>
                <td className="py-2">Event name</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 font-mono">userId</td>
                <td className="py-2">string</td>
                <td className="py-2">Yes</td>
                <td className="py-2">Unique user identifier</td>
              </tr>
              <tr className="border-b border-border">
                <td className="py-2 font-mono">properties</td>
                <td className="py-2">object</td>
                <td className="py-2">No</td>
                <td className="py-2">Custom event properties</td>
              </tr>
              <tr>
                <td className="py-2 font-mono">experimentKey</td>
                <td className="py-2">string</td>
                <td className="py-2">No</td>
                <td className="py-2">Associate event with specific experiment</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* TypeScript */}
      <section className="space-y-4">
        <h2 className="text-2xl font-bold">TypeScript Support</h2>
        <p className="text-muted-foreground">The SDK is fully typed. Import types for better development experience:</p>
        <CodeBlock
          code={`import type { 
  AuraSenseConfig,
  Variant,
  TrackOptions,
  FeatureFlagOptions,
} from '@aurasense/sdk';`}
          id="types"
        />
      </section>
    </div>
  )
}
