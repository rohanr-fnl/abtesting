import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Zap, Globe, Clock } from "lucide-react"

export default function EdgeMiddlewarePage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          Guides
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Edge Middleware</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Run A/B tests at the edge for zero-flicker experiences and instant variant assignment.
        </p>
      </div>

      {/* Benefits */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Why Edge Middleware?</h2>
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Zap className="h-8 w-8 text-yellow-500 mb-3" />
              <h3 className="font-semibold mb-2">Zero Flicker</h3>
              <p className="text-sm text-muted-foreground">
                Variants are assigned before the page loads, eliminating visual flicker
              </p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Globe className="h-8 w-8 text-blue-500 mb-3" />
              <h3 className="font-semibold mb-2">Global Edge</h3>
              <p className="text-sm text-muted-foreground">Run at 300+ edge locations worldwide for minimal latency</p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/30">
            <CardContent className="p-6">
              <Clock className="h-8 w-8 text-green-500 mb-3" />
              <h3 className="font-semibold mb-2">{"<"}50ms</h3>
              <p className="text-sm text-muted-foreground">Sub-50ms variant assignment at the edge</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Vercel Setup */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Vercel Edge Middleware</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// middleware.ts
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AuraSenseEdge } from '@aurasense/edge';

const aurasense = new AuraSenseEdge({
  projectId: 'your-project-id'
});

export async function middleware(request: NextRequest) {
  // Get or create user ID from cookie
  let userId = request.cookies.get('aura_user_id')?.value;
  
  if (!userId) {
    userId = crypto.randomUUID();
  }

  // Get experiment variant
  const variant = await aurasense.getVariant('homepage-test', {
    userId,
    attributes: {
      country: request.geo?.country || 'US',
      device: request.headers.get('sec-ch-ua-mobile') ? 'mobile' : 'desktop'
    }
  });

  // Rewrite to variant-specific page
  const response = NextResponse.rewrite(
    new URL(\`/\${variant}\${request.nextUrl.pathname}\`, request.url)
  );

  // Set user ID cookie
  response.cookies.set('aura_user_id', userId, {
    maxAge: 365 * 24 * 60 * 60,
    httpOnly: true
  });

  // Set variant cookie for client-side tracking
  response.cookies.set('aura_variant_homepage', variant);

  return response;
}

export const config = {
  matcher: ['/', '/pricing', '/features']
};`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* URL Rewriting */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">URL-Based Variants</h2>
        <p className="text-muted-foreground">Serve different pages based on variant assignment:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// File structure
app/
├── (control)/
│   └── page.tsx        # Control variant
├── (variant-a)/
│   └── page.tsx        # Variant A
└── (variant-b)/
    └── page.tsx        # Variant B

// middleware.ts
const variant = await aurasense.getVariant('homepage-test', { userId });

// Rewrite URL based on variant
const url = request.nextUrl.clone();
url.pathname = \`/(\${variant})\${url.pathname}\`;
return NextResponse.rewrite(url);`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Response Headers */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Response Header Approach</h2>
        <p className="text-muted-foreground">Pass variant info via headers for client-side rendering:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// middleware.ts
export async function middleware(request: NextRequest) {
  const variant = await aurasense.getVariant('cta-test', { userId });

  const response = NextResponse.next();
  response.headers.set('x-experiment-variant', variant);
  
  return response;
}

// In your component (server component)
import { headers } from 'next/headers';

export default function CTAButton() {
  const headersList = headers();
  const variant = headersList.get('x-experiment-variant') || 'control';

  return variant === 'large-cta' ? (
    <LargeCTAButton />
  ) : (
    <StandardCTAButton />
  );
}`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Caching */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Edge Caching</h2>
        <Alert>
          <Zap className="h-4 w-4" />
          <AlertTitle>Performance Tip</AlertTitle>
          <AlertDescription>
            Experiment configurations are cached at the edge for instant variant assignment without network round-trips.
          </AlertDescription>
        </Alert>
        <Card className="bg-secondary/30 mt-4">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// Configure caching behavior
const aurasense = new AuraSenseEdge({
  projectId: 'your-project-id',
  
  // Cache experiment configs for 60 seconds
  cacheTTL: 60,
  
  // Use stale-while-revalidate pattern
  staleWhileRevalidate: true
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Cloudflare Workers */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Cloudflare Workers</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-4 overflow-x-auto">
              <code className="text-sm">{`// worker.js
import { AuraSenseEdge } from '@aurasense/edge';

const aurasense = new AuraSenseEdge({
  projectId: 'your-project-id'
});

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const userId = getCookie(request, 'aura_user_id') || crypto.randomUUID();
    
    const variant = await aurasense.getVariant('landing-test', {
      userId,
      attributes: {
        country: request.cf?.country
      }
    });

    // Fetch variant-specific content
    const response = await fetch(\`\${url.origin}/variants/\${variant}\`);
    
    return new Response(response.body, {
      headers: {
        ...response.headers,
        'Set-Cookie': \`aura_user_id=\${userId}; Max-Age=31536000\`
      }
    });
  }
};`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
