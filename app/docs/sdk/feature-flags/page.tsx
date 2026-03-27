import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info, Zap } from "lucide-react"

export default function FeatureFlagsSDKPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          SDK Reference
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Feature Flags</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Control feature rollouts with boolean flags and advanced targeting.
        </p>
      </div>

      {/* Basic Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Basic Usage</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { AuraSense } from '@aurasense/sdk';

const client = AuraSense.init({ projectId: 'your-project-id' });

// Check if feature is enabled
const isEnabled = client.isFeatureEnabled('dark-mode');

if (isEnabled) {
  enableDarkMode();
}

// Or with React
import { useFeatureFlag } from '@aurasense/react';

function App() {
  const darkModeEnabled = useFeatureFlag('dark-mode');
  
  return (
    <div className={darkModeEnabled ? 'dark' : 'light'}>
      {/* ... */}
    </div>
  );
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* With Default Values */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Default Values</h2>
        <p className="text-muted-foreground">Always provide defaults for graceful degradation:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Boolean flag with default
const isEnabled = client.isFeatureEnabled('new-checkout', {
  defaultValue: false
});

// String flag
const theme = client.getFeatureValue('theme', {
  defaultValue: 'system'
});

// JSON flag
const config = client.getFeatureValue('pricing-config', {
  defaultValue: {
    showAnnual: true,
    discount: 0.2,
    trialDays: 14
  }
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Typed Flags */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Typed Feature Values</h2>
        <p className="text-muted-foreground">Feature flags can return different types of values:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Boolean (most common)
const enabled: boolean = client.isFeatureEnabled('beta-access');

// String
const variant: string = client.getFeatureString('button-text', 'Sign Up');

// Number
const limit: number = client.getFeatureNumber('max-uploads', 10);

// JSON object
interface PricingConfig {
  showAnnual: boolean;
  discount: number;
  currency: string;
}

const pricing = client.getFeatureJSON<PricingConfig>('pricing-config', {
  showAnnual: true,
  discount: 0.2,
  currency: 'USD'
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Targeting */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">User Targeting</h2>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Targeting Rules</AlertTitle>
          <AlertDescription>
            Feature flags are evaluated against user attributes set during initialization or via identify().
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Set user attributes
client.identify('user-123', {
  plan: 'enterprise',
  company: 'Acme Inc',
  employeeCount: 500,
  country: 'US'
});

// Flag will be evaluated against these attributes
// Based on rules configured in the dashboard:
// - plan = 'enterprise' -> enabled
// - employeeCount > 100 -> enabled
// - country in ['US', 'CA'] -> enabled

const hasAdvancedAnalytics = client.isFeatureEnabled('advanced-analytics');`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Percentage Rollouts */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Percentage Rollouts</h2>
        <p className="text-muted-foreground">Gradually roll out features to a percentage of users:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Configure in dashboard: 25% rollout
// The SDK handles consistent assignment based on userId

const hasNewUI = client.isFeatureEnabled('new-dashboard-ui');

// Same user always gets the same result
// Rollout percentage can be increased without affecting
// users who already have the feature enabled`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Real-time Updates */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Real-time Updates</h2>
        <Alert>
          <Zap className="h-4 w-4" />
          <AlertTitle>Live Updates</AlertTitle>
          <AlertDescription>
            Flag changes propagate in real-time without requiring a page refresh or app restart.
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Subscribe to flag changes
client.onFlagChange('maintenance-mode', (newValue, oldValue) => {
  if (newValue === true) {
    showMaintenanceBanner();
  }
});

// Subscribe to all flag changes
client.onAnyFlagChange((flagKey, newValue) => {
  console.log(\`Flag \${flagKey} changed to \${newValue}\`);
});

// React component updates automatically
function MaintenanceBanner() {
  const inMaintenance = useFeatureFlag('maintenance-mode');
  
  if (!inMaintenance) return null;
  
  return (
    <Banner variant="warning">
      System maintenance in progress
    </Banner>
  );
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* List All Flags */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Getting All Flags</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Get all evaluated flags for current user
const flags = client.getAllFeatureFlags();

console.log(flags);
// {
//   'dark-mode': true,
//   'new-checkout': false,
//   'max-uploads': 25,
//   'pricing-config': { showAnnual: true, discount: 0.2 }
// }

// Useful for debugging or passing to analytics
analytics.setUserProperties({
  featureFlags: flags
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
