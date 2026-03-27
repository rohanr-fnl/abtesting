"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Info, BarChart3 } from "lucide-react"

export default function TrackingSDKPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          SDK Reference
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Event Tracking</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Track conversions, user actions, and custom events to measure experiment success.
        </p>
      </div>

      {/* Basic Tracking */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Basic Event Tracking</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`import { AuraSense } from '@aurasense/sdk';

const client = AuraSense.init({ projectId: 'your-project-id' });

// Track a simple event
client.track('button_clicked');

// Track with properties
client.track('purchase_completed', {
  revenue: 99.99,
  currency: 'USD',
  productId: 'pro-plan',
  quantity: 1
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Conversion Events */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Conversion Events</h2>
        <p className="text-muted-foreground">Track events that map to your experiment goals:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Primary conversion metric
client.track('signup_completed');

// Secondary metrics
client.track('email_verified');
client.track('profile_completed');
client.track('first_purchase');

// Revenue tracking for e-commerce
client.track('order_placed', {
  revenue: 149.99,
  orderId: 'order-123',
  items: [
    { sku: 'SKU-001', price: 49.99, quantity: 2 },
    { sku: 'SKU-002', price: 50.01, quantity: 1 }
  ]
});`}</code>
            </pre>
          </CardContent>
        </Card>
        <Alert>
          <BarChart3 className="h-4 w-4" />
          <AlertTitle>Automatic Attribution</AlertTitle>
          <AlertDescription>
            Events are automatically attributed to active experiments. No manual linking required.
          </AlertDescription>
        </Alert>
      </section>

      {/* Revenue Tracking */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Revenue Tracking</h2>
        <p className="text-muted-foreground">Track revenue for ROI analysis:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Simple revenue event
client.trackRevenue(99.99, 'USD');

// Detailed revenue event
client.trackRevenue(299.99, 'USD', {
  orderId: 'order-456',
  productCategory: 'subscription',
  plan: 'enterprise',
  isRecurring: true
});

// Track refunds (negative revenue)
client.trackRevenue(-49.99, 'USD', {
  orderId: 'order-456',
  reason: 'customer_requested'
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Page Views */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Page View Tracking</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Auto-track page views (enabled by default)
const client = AuraSense.init({
  projectId: 'your-project-id',
  autoTrackPageViews: true
});

// Manual page view tracking (for SPAs)
client.trackPageView('/pricing');

// With additional properties
client.trackPageView('/product/123', {
  productId: '123',
  category: 'electronics',
  referrer: document.referrer
});

// React Router integration
import { useLocation } from 'react-router-dom';

function PageTracker() {
  const location = useLocation();
  
  useEffect(() => {
    client.trackPageView(location.pathname);
  }, [location]);
  
  return null;
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* User Properties */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">User Properties</h2>
        <p className="text-muted-foreground">Set persistent user properties for segmentation:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Set user properties
client.setUserProperties({
  plan: 'premium',
  industry: 'saas',
  companySize: '50-200',
  signupDate: '2024-01-15'
});

// Increment numeric properties
client.incrementUserProperty('loginCount');
client.incrementUserProperty('totalPurchases', 1);

// Append to list properties
client.appendUserProperty('viewedProducts', 'product-123');

// Set once (only if not already set)
client.setUserPropertyOnce('firstVisit', new Date().toISOString());`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Batching & Performance */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Batching & Performance</h2>
        <Alert>
          <Info className="h-4 w-4" />
          <AlertTitle>Automatic Batching</AlertTitle>
          <AlertDescription>
            Events are automatically batched and sent in bulk to minimize network requests.
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Configure batching behavior
const client = AuraSense.init({
  projectId: 'your-project-id',
  flushInterval: 10000,    // Flush every 10 seconds
  flushQueueSize: 20,      // Or when 20 events queued
  maxQueueSize: 1000       // Maximum events to queue
});

// Force flush (e.g., before page unload)
window.addEventListener('beforeunload', () => {
  client.flush();
});

// Or use the provided helper
client.enablePageUnloadFlush();`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Debug Mode */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Debug Mode</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Enable debug logging
const client = AuraSense.init({
  projectId: 'your-project-id',
  debug: true
});

// Console output:
// [AuraSense] Event tracked: button_clicked
// [AuraSense] Properties: { buttonId: 'cta-hero' }
// [AuraSense] Attributed to experiments: ['hero-test']
// [AuraSense] Flushing 5 events to server...
// [AuraSense] Events sent successfully`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
