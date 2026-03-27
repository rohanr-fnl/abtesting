import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function EventsAPIPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          API Reference
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Events API</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Track conversions, user actions, and custom events via the REST API.
        </p>
      </div>

      {/* Track Event */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Track Event</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-blue-600">POST</Badge>
              <code className="text-sm">/v1/events</code>
            </div>
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X POST "https://api.aurasense.io/v1/events" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "event": "purchase_completed",
    "userId": "user_123",
    "properties": {
      "revenue": 99.99,
      "currency": "USD",
      "productId": "prod_abc",
      "quantity": 1
    },
    "timestamp": "2024-01-15T10:30:00Z"
  }'

# Response
{
  "success": true,
  "eventId": "evt_xyz789"
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Batch Events */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Batch Events</h2>
        <p className="text-muted-foreground">Send multiple events in a single request for better performance:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-blue-600">POST</Badge>
              <code className="text-sm">/v1/events/batch</code>
            </div>
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X POST "https://api.aurasense.io/v1/events/batch" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "events": [
      {
        "event": "page_view",
        "userId": "user_123",
        "properties": { "page": "/pricing" }
      },
      {
        "event": "button_clicked",
        "userId": "user_123",
        "properties": { "buttonId": "cta-signup" }
      },
      {
        "event": "signup_started",
        "userId": "user_123"
      }
    ]
  }'

# Response
{
  "success": true,
  "processed": 3,
  "failed": 0
}`}</code>
            </pre>
          </CardContent>
        </Card>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Batch Limits</AlertTitle>
          <AlertDescription>
            Maximum 100 events per batch request. For higher volumes, use multiple requests or our streaming API.
          </AlertDescription>
        </Alert>
      </section>

      {/* Track Exposure */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Track Experiment Exposure</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-blue-600">POST</Badge>
              <code className="text-sm">/v1/exposures</code>
            </div>
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X POST "https://api.aurasense.io/v1/exposures" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "experimentKey": "checkout-flow",
    "variant": "multi-step",
    "userId": "user_123",
    "timestamp": "2024-01-15T10:30:00Z"
  }'

# Response
{
  "success": true,
  "exposureId": "exp_evt_abc"
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Event Schema */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Event Schema</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 font-semibold">Field</th>
                  <th className="text-left py-2 font-semibold">Type</th>
                  <th className="text-left py-2 font-semibold">Required</th>
                  <th className="text-left py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">event</code>
                  </td>
                  <td className="py-2 text-muted-foreground">string</td>
                  <td className="py-2 text-muted-foreground">Yes</td>
                  <td className="py-2 text-muted-foreground">Event name</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">userId</code>
                  </td>
                  <td className="py-2 text-muted-foreground">string</td>
                  <td className="py-2 text-muted-foreground">Yes*</td>
                  <td className="py-2 text-muted-foreground">User identifier</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">anonymousId</code>
                  </td>
                  <td className="py-2 text-muted-foreground">string</td>
                  <td className="py-2 text-muted-foreground">Yes*</td>
                  <td className="py-2 text-muted-foreground">Anonymous identifier</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">properties</code>
                  </td>
                  <td className="py-2 text-muted-foreground">object</td>
                  <td className="py-2 text-muted-foreground">No</td>
                  <td className="py-2 text-muted-foreground">Event properties</td>
                </tr>
                <tr>
                  <td className="py-2">
                    <code className="text-primary">timestamp</code>
                  </td>
                  <td className="py-2 text-muted-foreground">ISO 8601</td>
                  <td className="py-2 text-muted-foreground">No</td>
                  <td className="py-2 text-muted-foreground">Event timestamp</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-muted-foreground mt-3">* Either userId or anonymousId is required</p>
          </CardContent>
        </Card>
      </section>

      {/* Reserved Properties */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Reserved Properties</h2>
        <p className="text-muted-foreground">These property names have special meaning in analytics:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-6">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 font-semibold">Property</th>
                  <th className="text-left py-2 font-semibold">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">revenue</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Revenue amount (used in ROI calculations)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">currency</code>
                  </td>
                  <td className="py-2 text-muted-foreground">ISO currency code (USD, EUR, etc.)</td>
                </tr>
                <tr className="border-b border-border/50">
                  <td className="py-2">
                    <code className="text-primary">value</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Numeric value for custom metrics</td>
                </tr>
                <tr>
                  <td className="py-2">
                    <code className="text-primary">$ip</code>
                  </td>
                  <td className="py-2 text-muted-foreground">Client IP address (for geo lookup)</td>
                </tr>
              </tbody>
            </table>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
