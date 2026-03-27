import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { ArrowRight, Lock, Zap, Globe } from "lucide-react"

export default function APIPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          API Reference
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">REST API</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Manage experiments, feature flags, and analytics programmatically with the AuraSense REST API.
        </p>
      </div>

      {/* Base URL */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Base URL</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <code className="text-lg text-primary">https://api.aurasense.io/v1</code>
          </CardContent>
        </Card>
      </section>

      {/* Features */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Features</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Lock className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Secure</h3>
              <p className="text-sm text-muted-foreground">API key authentication with scoped permissions</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Zap className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Fast</h3>
              <p className="text-sm text-muted-foreground">Edge-deployed with sub-50ms response times</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Globe className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">RESTful</h3>
              <p className="text-sm text-muted-foreground">Standard REST conventions with JSON responses</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Quick Example */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Quick Example</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X GET "https://api.aurasense.io/v1/experiments" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"

# Response
{
  "data": [
    {
      "id": "exp_abc123",
      "name": "Checkout Flow Test",
      "key": "checkout-flow",
      "status": "running",
      "variants": [
        { "key": "control", "weight": 50 },
        { "key": "multi-step", "weight": 50 }
      ]
    }
  ],
  "meta": {
    "total": 12,
    "page": 1,
    "perPage": 20
  }
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Endpoints Overview */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Available Endpoints</h2>
        <div className="space-y-3">
          <Link href="/docs/api/authentication" className="block">
            <Card className="bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Authentication</h3>
                  <p className="text-sm text-muted-foreground">API keys, scopes, and authentication methods</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/docs/api/experiments" className="block">
            <Card className="bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Experiments API</h3>
                  <p className="text-sm text-muted-foreground">Create, update, and manage A/B tests</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          <Link href="/docs/api/events" className="block">
            <Card className="bg-secondary/30 hover:bg-secondary/50 transition-colors">
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <h3 className="font-semibold">Events API</h3>
                  <p className="text-sm text-muted-foreground">Track conversions and custom events</p>
                </div>
                <ArrowRight className="h-5 w-5 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Rate Limits */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Rate Limits</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 font-semibold">Plan</th>
                  <th className="text-left py-2 font-semibold">Requests/min</th>
                  <th className="text-left py-2 font-semibold">Burst</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-2">Free</td>
                  <td className="py-2 text-muted-foreground">60</td>
                  <td className="py-2 text-muted-foreground">10</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">Pro</td>
                  <td className="py-2 text-muted-foreground">600</td>
                  <td className="py-2 text-muted-foreground">100</td>
                </tr>
                <tr>
                  <td className="py-2">Enterprise</td>
                  <td className="py-2 text-muted-foreground">Unlimited</td>
                  <td className="py-2 text-muted-foreground">Custom</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>

      {/* Error Codes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Error Codes</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 font-semibold">Code</th>
                  <th className="text-left py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code>400</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Bad Request - Invalid parameters</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code>401</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Unauthorized - Invalid or missing API key</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code>403</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Forbidden - Insufficient permissions</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code>404</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Not Found - Resource doesn't exist</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code>429</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Too Many Requests - Rate limit exceeded</td>
                </tr>
                <tr>
                  <td className="py-2">
                    <code>500</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Internal Server Error</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
