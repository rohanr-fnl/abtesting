import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

export default function ExperimentsAPIPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          API Reference
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Experiments API</h1>
        <p className="mt-4 text-lg text-muted-foreground">Create, update, and manage A/B tests programmatically.</p>
      </div>

      {/* List Experiments */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">List Experiments</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-green-600">GET</Badge>
              <code className="text-sm">/v1/experiments</code>
            </div>
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X GET "https://api.aurasense.io/v1/experiments?status=running" \\
  -H "Authorization: Bearer YOUR_API_KEY"

# Query Parameters
# status: draft, running, paused, completed
# page: Page number (default: 1)
# perPage: Results per page (default: 20, max: 100)

# Response
{
  "data": [
    {
      "id": "exp_abc123",
      "name": "Checkout Flow Test",
      "key": "checkout-flow",
      "status": "running",
      "traffic": 100,
      "variants": [
        { "key": "control", "name": "Control", "weight": 50 },
        { "key": "multi-step", "name": "Multi-Step", "weight": 50 }
      ],
      "metrics": ["conversion_rate", "revenue"],
      "createdAt": "2024-01-10T10:00:00Z",
      "startedAt": "2024-01-12T10:00:00Z"
    }
  ],
  "meta": { "total": 12, "page": 1, "perPage": 20 }
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Get Experiment */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Get Experiment</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-green-600">GET</Badge>
              <code className="text-sm">/v1/experiments/:id</code>
            </div>
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X GET "https://api.aurasense.io/v1/experiments/exp_abc123" \\
  -H "Authorization: Bearer YOUR_API_KEY"

# Response
{
  "id": "exp_abc123",
  "name": "Checkout Flow Test",
  "key": "checkout-flow",
  "description": "Testing multi-step vs single-page checkout",
  "status": "running",
  "traffic": 100,
  "variants": [...],
  "targeting": {
    "devices": ["desktop", "mobile"],
    "countries": ["US", "CA", "UK"]
  },
  "metrics": ["conversion_rate", "revenue", "cart_abandonment"],
  "results": {
    "control": { "visitors": 5420, "conversions": 312, "rate": 5.76 },
    "multi-step": { "visitors": 5380, "conversions": 398, "rate": 7.40 }
  },
  "statisticalSignificance": 0.97,
  "createdAt": "2024-01-10T10:00:00Z",
  "startedAt": "2024-01-12T10:00:00Z"
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Create Experiment */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Create Experiment</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-blue-600">POST</Badge>
              <code className="text-sm">/v1/experiments</code>
            </div>
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X POST "https://api.aurasense.io/v1/experiments" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "New Pricing Page",
    "key": "pricing-page-v2",
    "description": "Testing new pricing layout",
    "traffic": 50,
    "variants": [
      { "key": "control", "name": "Current Design", "weight": 50 },
      { "key": "new-layout", "name": "New Layout", "weight": 50 }
    ],
    "targeting": {
      "devices": ["desktop"],
      "countries": ["US"]
    },
    "metrics": ["signup_rate", "plan_selected"]
  }'

# Response
{
  "id": "exp_new456",
  "name": "New Pricing Page",
  "key": "pricing-page-v2",
  "status": "draft",
  ...
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Update Experiment */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Update Experiment</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-yellow-600">PATCH</Badge>
              <code className="text-sm">/v1/experiments/:id</code>
            </div>
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X PATCH "https://api.aurasense.io/v1/experiments/exp_abc123" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "traffic": 75,
    "description": "Updated description"
  }'`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Start/Stop Experiment */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Start / Pause / Complete</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`# Start an experiment
curl -X POST "https://api.aurasense.io/v1/experiments/exp_abc123/start" \\
  -H "Authorization: Bearer YOUR_API_KEY"

# Pause an experiment
curl -X POST "https://api.aurasense.io/v1/experiments/exp_abc123/pause" \\
  -H "Authorization: Bearer YOUR_API_KEY"

# Complete and declare winner
curl -X POST "https://api.aurasense.io/v1/experiments/exp_abc123/complete" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{ "winner": "multi-step" }'`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Delete Experiment */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Delete Experiment</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Badge className="bg-red-600">DELETE</Badge>
              <code className="text-sm">/v1/experiments/:id</code>
            </div>
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`curl -X DELETE "https://api.aurasense.io/v1/experiments/exp_abc123" \\
  -H "Authorization: Bearer YOUR_API_KEY"

# Note: Only draft experiments can be deleted.
# Running/completed experiments must be archived instead.`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
