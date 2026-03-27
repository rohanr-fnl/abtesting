import type React from "react"
import Link from "next/link"
import { FlaskConical, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

const docsSidebar = [
  {
    title: "Getting Started",
    links: [
      { href: "/docs", label: "Introduction" },
      { href: "/docs/quickstart", label: "Quickstart" },
      { href: "/docs/installation", label: "Installation" },
    ],
  },
  {
    title: "SDK Reference",
    links: [
      { href: "/docs/sdk", label: "Overview" },
      { href: "/docs/sdk/initialization", label: "Initialization" },
      { href: "/docs/sdk/experiments", label: "Experiments" },
      { href: "/docs/sdk/feature-flags", label: "Feature Flags" },
      { href: "/docs/sdk/tracking", label: "Event Tracking" },
    ],
  },
  {
    title: "API Reference",
    links: [
      { href: "/docs/api", label: "REST API" },
      { href: "/docs/api/reference", label: "Full API Reference" },
      { href: "/docs/api/authentication", label: "Authentication" },
      { href: "/docs/api/experiments", label: "Experiments API" },
      { href: "/docs/api/events", label: "Events API" },
    ],
  },
  {
    title: "Implementation",
    links: [{ href: "/docs/implementation", label: "API Implementation Guide" }],
  },
  {
    title: "Guides",
    links: [
      { href: "/docs/guides/edge-middleware", label: "Edge Middleware" },
      { href: "/docs/guides/react", label: "React Integration" },
      { href: "/docs/guides/nextjs", label: "Next.js Integration" },
    ],
  },
]

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <FlaskConical className="h-5 w-5 text-primary-foreground" />
                </div>
                <span className="text-lg font-bold">AuraSense</span>
              </Link>
              <span className="text-muted-foreground">/</span>
              <span className="font-medium">Documentation</span>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex gap-12 py-8">
          {/* Sidebar */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <nav className="sticky top-24 space-y-8">
              {docsSidebar.map((section) => (
                <div key={section.title}>
                  <h4 className="mb-2 text-sm font-semibold">{section.title}</h4>
                  <ul className="space-y-1">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="block rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </aside>

          {/* Content */}
          <main className="min-w-0 flex-1">{children}</main>
        </div>
      </div>
    </div>
  )
}
