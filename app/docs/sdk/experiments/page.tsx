import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info, Lightbulb } from "lucide-react"

export default function ExperimentsSDKPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          SDK Reference
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Experiments</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Learn how to implement A/B tests and multivariate experiments in your application.
        </p>
      </div>

      {/* Getting a Variant */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Getting a Variant</h2>
        <p className="text-muted-foreground">
          Use <code className="text-primary">getVariant()</code> to get the assigned variant for an experiment:
        </p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { AuraSense } from '@aurasense/sdk';

const client = AuraSense.init({ projectId: 'your-project-id' });

// Get variant assignment
const variant = client.getVariant('pricing-page-test');

// Use the variant
if (variant === 'variant-a') {
  showNewPricingPage();
} else {
  showOriginalPricingPage();
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Variant Object */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variant Details</h2>
        <p className="text-muted-foreground">Get full variant details including payload data:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`const experiment = client.getExperiment('checkout-flow');

console.log(experiment);
// {
//   key: 'checkout-flow',
//   variant: 'multi-step',
//   payload: {
//     steps: 3,
//     showProgressBar: true,
//     buttonColor: '#6366f1'
//   },
//   inExperiment: true
// }

// Access payload data
const { steps, showProgressBar } = experiment.payload;`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Default Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Default Variants</h2>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Best Practice</AlertTitle>
          <AlertDescription>
            Always provide a default variant to ensure your code works even if the SDK is unavailable.
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// With default variant
const variant = client.getVariant('new-feature', {
  defaultVariant: 'control'
});

// With default payload
const experiment = client.getExperiment('hero-section', {
  defaultVariant: 'control',
  defaultPayload: {
    headline: 'Welcome to Our Platform',
    ctaText: 'Get Started'
  }
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Multivariate Tests */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Multivariate Tests</h2>
        <p className="text-muted-foreground">Handle experiments with multiple variants:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`const variant = client.getVariant('button-color-test');

switch (variant) {
  case 'red':
    buttonClass = 'bg-red-500';
    break;
  case 'blue':
    buttonClass = 'bg-blue-500';
    break;
  case 'green':
    buttonClass = 'bg-green-500';
    break;
  default:
    buttonClass = 'bg-gray-500'; // control
}

// Or use a mapping object
const colorMap = {
  control: 'bg-gray-500',
  red: 'bg-red-500',
  blue: 'bg-blue-500',
  green: 'bg-green-500'
};

const buttonClass = colorMap[variant] || colorMap.control;`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Exposure Tracking */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Exposure Tracking</h2>
        <p className="text-muted-foreground">Control when experiment exposures are tracked:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Auto-track exposure (default)
const variant = client.getVariant('checkout-test');

// Disable auto-tracking
const variant = client.getVariant('checkout-test', {
  trackExposure: false
});

// Manually track when user actually sees the variant
if (userReachedCheckout) {
  client.trackExposure('checkout-test');
}`}</code>
            </pre>
          </CardContent>
        </Card>
        <Alert>
          <Lightbulb className="h-4 w-4" />
          <AlertTitle>Pro Tip</AlertTitle>
          <AlertDescription>
            Disable auto-tracking when you fetch variants before the user sees them, then manually track when the
            variant is actually displayed.
          </AlertDescription>
        </Alert>
      </section>

      {/* React Hook */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">React Hook</h2>
        <p className="text-muted-foreground">Use the React hook for cleaner component integration:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { useExperiment } from '@aurasense/react';

function PricingPage() {
  const { variant, payload, isLoading } = useExperiment('pricing-test');

  if (isLoading) {
    return <PricingPageSkeleton />;
  }

  return (
    <div>
      {variant === 'annual-first' ? (
        <AnnualPricingTable prices={payload.prices} />
      ) : (
        <MonthlyPricingTable prices={payload.prices} />
      )}
    </div>
  );
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Checking Experiment Status */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Checking Experiment Status</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Check if user is in the experiment
const { inExperiment } = client.getExperiment('beta-feature');

if (!inExperiment) {
  // User not in experiment (not targeted or experiment paused)
  return null;
}

// Get all active experiments for user
const activeExperiments = client.getActiveExperiments();
console.log(activeExperiments);
// ['pricing-test', 'checkout-flow', 'hero-section']`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
