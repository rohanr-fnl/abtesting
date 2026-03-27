"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info } from "lucide-react"

export default function ReactGuidePage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          Guides
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">React Integration</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Integrate AuraSense with React applications using hooks and components.
        </p>
      </div>

      {/* Installation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Installation</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`npm install @aurasense/react

# or
yarn add @aurasense/react

# or
pnpm add @aurasense/react`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Provider Setup */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Provider Setup</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// App.tsx or _app.tsx
import { AuraSenseProvider } from '@aurasense/react';

function App({ children }) {
  return (
    <AuraSenseProvider
      projectId="your-project-id"
      userId={user?.id}
      attributes={{
        plan: user?.plan,
        country: user?.country
      }}
    >
      {children}
    </AuraSenseProvider>
  );
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* useExperiment Hook */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">useExperiment Hook</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { useExperiment } from '@aurasense/react';

function PricingPage() {
  const { variant, payload, isLoading } = useExperiment('pricing-test');

  if (isLoading) {
    return <PricingSkeleton />;
  }

  return (
    <div>
      {variant === 'annual-first' ? (
        <AnnualPricingFirst prices={payload.prices} />
      ) : (
        <MonthlyPricingFirst prices={payload.prices} />
      )}
    </div>
  );
}

// With default values
function CheckoutPage() {
  const { variant } = useExperiment('checkout-flow', {
    defaultVariant: 'control',
    defaultPayload: { steps: 1 }
  });

  return <Checkout steps={variant === 'multi-step' ? 3 : 1} />;
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* useFeatureFlag Hook */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">useFeatureFlag Hook</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { useFeatureFlag } from '@aurasense/react';

function Sidebar() {
  const darkModeEnabled = useFeatureFlag('dark-mode', false);
  const maxUploads = useFeatureFlag('max-uploads', 10);

  return (
    <div className={darkModeEnabled ? 'dark' : 'light'}>
      <p>You can upload {maxUploads} files</p>
    </div>
  );
}

// With loading state
function BetaFeature() {
  const { value, isLoading } = useFeatureFlag('beta-dashboard');

  if (isLoading) return null;
  if (!value) return null;

  return <BetaDashboard />;
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Experiment Component */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Experiment Component</h2>
        <p className="text-muted-foreground">Declarative component for simple variant rendering:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { Experiment, Variant } from '@aurasense/react';

function HeroSection() {
  return (
    <Experiment name="hero-test">
      <Variant name="control">
        <ClassicHero />
      </Variant>
      <Variant name="video">
        <VideoHero />
      </Variant>
      <Variant name="animated">
        <AnimatedHero />
      </Variant>
    </Experiment>
  );
}

// With loading fallback
<Experiment name="hero-test" fallback={<HeroSkeleton />}>
  ...
</Experiment>`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* FeatureGate Component */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">FeatureGate Component</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { FeatureGate } from '@aurasense/react';

function App() {
  return (
    <div>
      {/* Show only if feature is enabled */}
      <FeatureGate flag="new-navigation">
        <NewNavigation />
      </FeatureGate>

      {/* With fallback */}
      <FeatureGate flag="new-checkout" fallback={<OldCheckout />}>
        <NewCheckout />
      </FeatureGate>

      {/* Inverted (show when disabled) */}
      <FeatureGate flag="maintenance-mode" inverted>
        <NormalContent />
      </FeatureGate>
    </div>
  );
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Tracking Events */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Tracking Events</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { useTrack } from '@aurasense/react';

function CheckoutButton() {
  const track = useTrack();

  const handleClick = () => {
    track('checkout_started', {
      cartValue: 99.99,
      itemCount: 3
    });
  };

  return <button onClick={handleClick}>Checkout</button>;
}

// Track on mount
import { useTrackOnMount } from '@aurasense/react';

function ProductPage({ productId }) {
  useTrackOnMount('product_viewed', { productId });

  return <Product id={productId} />;
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* SSR Considerations */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">SSR Considerations</h2>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Hydration Mismatch</AlertTitle>
          <AlertDescription>
            To avoid hydration mismatches, use the suppressHydrationWarning prop or render experiments only on the
            client.
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Option 1: Client-only rendering
import { useExperiment } from '@aurasense/react';

function PricingPage() {
  const [mounted, setMounted] = useState(false);
  const { variant } = useExperiment('pricing-test');

  useEffect(() => setMounted(true), []);

  if (!mounted) return <PricingSkeleton />;

  return variant === 'new' ? <NewPricing /> : <OldPricing />;
}

// Option 2: Use bootstrap data from server
<AuraSenseProvider
  projectId="your-project-id"
  bootstrapData={{
    'pricing-test': 'new-layout',
    'dark-mode': true
  }}
>
  {children}
</AuraSenseProvider>`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
