import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { AlertTriangle, Key, Shield } from "lucide-react"

export default function AuthenticationAPIPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          API Reference
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Authentication</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Authenticate API requests using API keys with scoped permissions.
        </p>
      </div>

      {/* API Keys */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Keys</h2>
        <p className="text-muted-foreground">
          Create API keys in your dashboard under Settings → API Keys. Each key can have different permission scopes.
        </p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`# Include your API key in the Authorization header
curl -X GET "https://api.aurasense.io/v1/experiments" \\
  -H "Authorization: Bearer aura_sk_live_abc123..."

# Or use the X-API-Key header
curl -X GET "https://api.aurasense.io/v1/experiments" \\
  -H "X-API-Key: aura_sk_live_abc123..."`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Key Types */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Key Types</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Key className="h-6 w-6 text-yellow-500" />
                <h3 className="font-semibold">Secret Keys</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Full access to management APIs. Use server-side only.
              </p>
              <code className="text-xs text-primary">aura_sk_live_...</code>
            </CardContent>
          </Card>
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="h-6 w-6 text-green-500" />
                <h3 className="font-semibold">Public Keys</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-3">
                Read-only access for client-side SDK. Safe to expose.
              </p>
              <code className="text-xs text-primary">aura_pk_live_...</code>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Permission Scopes */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Permission Scopes</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 font-semibold">Scope</th>
                  <th className="text-left py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">experiments:read</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Read experiment configurations</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">experiments:write</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Create and modify experiments</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">flags:read</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Read feature flag configurations</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">flags:write</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Create and modify feature flags</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">events:write</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Send tracking events</td>
                </tr>
                <tr>
                  <td className="py-2">
                    <code className="text-primary">analytics:read</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Access analytics data</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>

      {/* Security Warning */}
      <section className="space-y-4">
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Security Warning</AlertTitle>
          <AlertDescription>
            Never expose secret API keys in client-side code, public repositories, or browser environments. Use
            environment variables and server-side code for secret keys.
          </AlertDescription>
        </Alert>
      </section>

      {/* Environment Keys */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Environment Keys</h2>
        <p className="text-muted-foreground">Use separate keys for different environments:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`# .env.local (development)
AURASENSE_SECRET_KEY=aura_sk_test_abc123...

# .env.production
AURASENSE_SECRET_KEY=aura_sk_live_xyz789...

# Usage in code
const client = new AuraSenseAdmin({
  secretKey: process.env.AURASENSE_SECRET_KEY
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Key Rotation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Key Rotation</h2>
        <p className="text-muted-foreground">Rotate API keys periodically for security:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`# Create a new key via API
curl -X POST "https://api.aurasense.io/v1/api-keys" \\
  -H "Authorization: Bearer aura_sk_live_current..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Production Key v2",
    "scopes": ["experiments:read", "flags:read", "events:write"]
  }'

# Response includes the new key
{
  "id": "key_newxyz",
  "key": "aura_sk_live_newkey...",
  "name": "Production Key v2",
  "createdAt": "2024-01-15T10:00:00Z"
}

# Update your environment, then revoke the old key
curl -X DELETE "https://api.aurasense.io/v1/api-keys/key_oldabc" \\
  -H "Authorization: Bearer aura_sk_live_newkey..."`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
