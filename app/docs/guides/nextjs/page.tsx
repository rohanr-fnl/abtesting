import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Zap, Server, Layers } from "lucide-react"

export default function NextJSGuidePage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          Guides
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Next.js Integration</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Full-stack A/B testing with Next.js App Router, Server Components, and Edge Middleware.
        </p>
      </div>

      {/* Features */}
      <section className="space-y-4">
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Zap className="h-8 w-8 text-yellow-500 mb-3" />
              <h3 className="font-semibold mb-2">Edge Middleware</h3>
              <p className="text-sm text-muted-foreground">
                Zero-flicker experiments with edge-based variant assignment
              </p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Server className="h-8 w-8 text-blue-500 mb-3" />
              <h3 className="font-semibold mb-2">Server Components</h3>
              <p className="text-sm text-muted-foreground">Fetch variants server-side for optimal performance</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Layers className="h-8 w-8 text-green-500 mb-3" />
              <h3 className="font-semibold mb-2">App Router</h3>
              <p className="text-sm text-muted-foreground">First-class support for Next.js 13+ App Router</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Installation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Installation</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`npm install @aurasense/nextjs @aurasense/react`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* App Router Setup */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">App Router Setup</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// app/layout.tsx
import { AuraSenseProvider } from '@aurasense/react';
import { cookies } from 'next/headers';

export default function RootLayout({ children }) {
  const cookieStore = cookies();
  const userId = cookieStore.get('aura_user_id')?.value;

  return (
    <html>
      <body>
        <AuraSenseProvider
          projectId="your-project-id"
          userId={userId}
        >
          {children}
        </AuraSenseProvider>
      </body>
    </html>
  );
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Server Components */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Server Components</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// app/pricing/page.tsx
import { getExperiment } from '@aurasense/nextjs';
import { cookies } from 'next/headers';

export default async function PricingPage() {
  const cookieStore = cookies();
  const userId = cookieStore.get('aura_user_id')?.value;

  const { variant, payload } = await getExperiment('pricing-test', {
    userId,
    defaultVariant: 'control'
  });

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

// With caching
export const revalidate = 60; // Revalidate every 60 seconds`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Edge Middleware */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Edge Middleware</h2>
        <Alert>
          <Zap className="h-4 w-4" />
          <AlertTitle>Recommended for Zero Flicker</AlertTitle>
          <AlertDescription>
            Use edge middleware for experiments that affect above-the-fold content to eliminate visual flicker.
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { aurasenseMiddleware } from '@aurasense/nextjs/middleware';

export async function middleware(request: NextRequest) {
  return aurasenseMiddleware(request, {
    projectId: 'your-project-id',
    experiments: [
      {
        key: 'homepage-hero',
        paths: ['/'],
        rewrite: true // Rewrite to /variants/[variant]/
      },
      {
        key: 'pricing-layout',
        paths: ['/pricing'],
        cookie: true // Set variant in cookie
      }
    ]
  });
}

export const config = {
  matcher: ['/', '/pricing']
};`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Route Handlers */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Route Handlers (API Routes)</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// app/api/track/route.ts
import { NextResponse } from 'next/server';
import { trackEvent } from '@aurasense/nextjs';

export async function POST(request: Request) {
  const { event, properties } = await request.json();
  const userId = request.headers.get('x-user-id');

  await trackEvent(event, {
    userId,
    properties
  });

  return NextResponse.json({ success: true });
}

// app/api/experiment/[key]/route.ts
import { getExperiment } from '@aurasense/nextjs';

export async function GET(
  request: Request,
  { params }: { params: { key: string } }
) {
  const userId = request.headers.get('x-user-id');
  
  const experiment = await getExperiment(params.key, { userId });
  
  return NextResponse.json(experiment);
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Environment Variables */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Environment Variables</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`# .env.local
NEXT_PUBLIC_AURASENSE_PROJECT_ID=your-project-id

# Server-only (for management APIs)
AURASENSE_SECRET_KEY=aura_sk_live_...`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Dynamic Rendering */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Dynamic vs Static Rendering</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Force dynamic rendering for personalized experiments
export const dynamic = 'force-dynamic';

// Or use cookies/headers to opt into dynamic
import { cookies } from 'next/headers';

export default async function Page() {
  // Reading cookies makes this dynamic
  const userId = cookies().get('aura_user_id')?.value;
  
  const { variant } = await getExperiment('test', { userId });
  // ...
}

// For static pages with client-side experiments
// Use the React hooks in Client Components
'use client';

import { useExperiment } from '@aurasense/react';

export function DynamicSection() {
  const { variant } = useExperiment('footer-test');
  return variant === 'new' ? <NewFooter /> : <OldFooter />;
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
