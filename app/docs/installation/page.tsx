import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, Copy, Terminal } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function InstallationPage() {
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="mb-4">
          Getting Started
        </Badge>
        <h1 className="text-4xl font-bold tracking-tight">Installation</h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Install the AuraSense SDK in your project using your preferred package manager.
        </p>
      </div>

      {/* Package Managers */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Package Installation</h2>
        <div className="grid gap-4">
          <Card className="bg-secondary/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">npm</span>
                <Button variant="ghost" size="sm">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <pre className="bg-background rounded-md p-3 overflow-x-auto">
                <code className="text-sm text-green-400">npm install @aurasense/sdk</code>
              </pre>
            </CardContent>
          </Card>

          <Card className="bg-secondary/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">yarn</span>
                <Button variant="ghost" size="sm">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <pre className="bg-background rounded-md p-3 overflow-x-auto">
                <code className="text-sm text-green-400">yarn add @aurasense/sdk</code>
              </pre>
            </CardContent>
          </Card>

          <Card className="bg-secondary/30">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-muted-foreground">pnpm</span>
                <Button variant="ghost" size="sm">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              <pre className="bg-background rounded-md p-3 overflow-x-auto">
                <code className="text-sm text-green-400">pnpm add @aurasense/sdk</code>
              </pre>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Requirements */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Requirements</h2>
        <Card className="bg-secondary/30">
          <CardContent className="p-6">
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Node.js 16.x or later</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>React 17.x or later (for React SDK)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>Next.js 13.x or later (for Next.js integration)</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-500" />
                <span>TypeScript 4.7+ (optional but recommended)</span>
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* CDN Installation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">CDN Installation</h2>
        <p className="text-muted-foreground">For quick prototyping or non-bundled environments, you can use our CDN:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-3 overflow-x-auto">
              <code className="text-sm">{`<script src="https://cdn.aurasense.io/sdk/v1/aurasense.min.js"></script>
<script>
  AuraSense.init({ projectId: 'your-project-id' });
</script>`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Verify Installation */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Verify Installation</h2>
        <p className="text-muted-foreground">After installing, verify the SDK is working correctly:</p>
        <Card className="bg-secondary/30">
          <CardContent className="p-4">
            <pre className="bg-background rounded-md p-3 overflow-x-auto">
              <code className="text-sm">{`import { AuraSense } from '@aurasense/sdk';

// Initialize the SDK
const client = AuraSense.init({
  projectId: 'your-project-id',
  debug: true // Enable debug mode for verification
});

// Check connection
client.ping().then(() => {
  console.log('AuraSense SDK connected successfully!');
});`}</code>
            </pre>
          </CardContent>
        </Card>
      </section>

      {/* Next Steps */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Next Steps</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer">
            <CardContent className="p-6">
              <Terminal className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">SDK Initialization</h3>
              <p className="text-sm text-muted-foreground">
                Learn how to configure and initialize the SDK with advanced options.
              </p>
            </CardContent>
          </Card>
          <Card className="bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer">
            <CardContent className="p-6">
              <CheckCircle2 className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-semibold mb-2">Quickstart Guide</h3>
              <p className="text-sm text-muted-foreground">
                Get up and running with your first A/B test in under 5 minutes.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
