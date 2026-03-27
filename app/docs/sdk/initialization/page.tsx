import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Info } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function InitializationPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          SDK Reference
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Initialization</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Configure and initialize the AuraSense SDK with your project settings.
        </p>
      </div>

      {/* Basic Initialization */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Basic Initialization</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { AuraSense } from '@aurasense/sdk';

const client = AuraSense.init({
  projectId: 'your-project-id'
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Configuration Options */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Configuration Options</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`const client = AuraSense.init({
  // Required
  projectId: 'your-project-id',
  
  // Optional settings
  debug: false,              // Enable debug logging
  timeout: 5000,             // Request timeout in ms
  retries: 3,                // Number of retry attempts
  cacheTime: 60000,          // Cache duration in ms
  
  // User identification
  userId: 'user-123',        // Stable user identifier
  
  // Custom attributes for targeting
  attributes: {
    plan: 'premium',
    country: 'US',
    deviceType: 'mobile'
  },
  
  // Callbacks
  onReady: () => console.log('SDK ready'),
  onError: (err) => console.error('SDK error:', err),
  onExperimentViewed: (exp) => console.log('Experiment:', exp)
});`}</code>
            </pre>
          </CardContent>
        </Card>

        {/* Options Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold">Option</th>
                <th className="text-left py-3 px-4 font-semibold">Type</th>
                <th className="text-left py-3 px-4 font-semibold">Default</th>
                <th className="text-left py-3 px-4 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">
                  <code className="text-primary">projectId</code>
                </td>
                <td className="py-3 px-4 text-muted-foreground">string</td>
                <td className="py-3 px-4 text-muted-foreground">required</td>
                <td className="py-3 px-4 text-muted-foreground">Your AuraSense project ID</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">
                  <code className="text-primary">debug</code>
                </td>
                <td className="py-3 px-4 text-muted-foreground">boolean</td>
                <td className="py-3 px-4 text-muted-foreground">false</td>
                <td className="py-3 px-4 text-muted-foreground">Enable debug logging</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">
                  <code className="text-primary">timeout</code>
                </td>
                <td className="py-3 px-4 text-muted-foreground">number</td>
                <td className="py-3 px-4 text-muted-foreground">5000</td>
                <td className="py-3 px-4 text-muted-foreground">Request timeout in milliseconds</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">
                  <code className="text-primary">userId</code>
                </td>
                <td className="py-3 px-4 text-muted-foreground">string</td>
                <td className="py-3 px-4 text-muted-foreground">auto-generated</td>
                <td className="py-3 px-4 text-muted-foreground">Stable user identifier</td>
              </tr>
              <tr className="border-b border-border/50">
                <td className="py-3 px-4">
                  <code className="text-primary">attributes</code>
                </td>
                <td className="py-3 px-4 text-muted-foreground">object</td>
                <td className="py-3 px-4 text-muted-foreground">{"{}"}</td>
                <td className="py-3 px-4 text-muted-foreground">Custom attributes for targeting</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Async Initialization */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Async Initialization</h2>
        <p className="text-muted-foreground">Wait for the SDK to be fully initialized before accessing experiments:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Using async/await
const client = await AuraSense.initAsync({
  projectId: 'your-project-id'
});

// SDK is now ready, experiments are cached
const variant = client.getVariant('my-experiment');

// Or use the onReady callback
AuraSense.init({
  projectId: 'your-project-id',
  onReady: (client) => {
    const variant = client.getVariant('my-experiment');
  }
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* User Identification */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">User Identification</h2>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Important</AlertTitle>
          <AlertDescription>
            For consistent experiment assignment, always provide a stable userId when the user is authenticated.
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Set user ID after authentication
client.identify('user-123', {
  email: 'user@example.com',
  plan: 'premium',
  createdAt: '2024-01-15'
});

// Update attributes later
client.setAttributes({
  plan: 'enterprise',
  teamSize: 50
});

// Reset for logout
client.reset();`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Error Handling */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Error Handling</h2>
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Graceful Degradation</AlertTitle>
          <AlertDescription>
            The SDK is designed to fail gracefully. If initialization fails, experiments will return their default
            variants.
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`const client = AuraSense.init({
  projectId: 'your-project-id',
  onError: (error) => {
    // Log to your error tracking service
    Sentry.captureException(error);
  }
});

// Experiments will still work with defaults
// even if SDK fails to connect
const variant = client.getVariant('checkout-flow', {
  defaultVariant: 'control'
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
