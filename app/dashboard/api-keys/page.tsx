"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Copy, Eye, EyeOff, Trash2, Key, Check } from "lucide-react"

const apiKeys = [
  {
    id: "1",
    name: "Production SDK",
    keyPreview: "fnl_live_****...a8f2",
    fullKey: "fnl_live_1234567890abcdef1234567890a8f2",
    environment: "production",
    scopes: ["read:experiments", "read:flags", "write:events"],
    created: "Dec 15, 2025",
    lastUsed: "2 minutes ago",
  },
  {
    id: "2",
    name: "Staging SDK",
    keyPreview: "fnl_test_****...b9c3",
    fullKey: "fnl_test_abcdef1234567890abcdef1234b9c3",
    environment: "staging",
    scopes: ["read:experiments", "read:flags", "write:events"],
    created: "Dec 10, 2025",
    lastUsed: "1 hour ago",
  },
  {
    id: "3",
    name: "CI/CD Pipeline",
    keyPreview: "fnl_live_****...c7d4",
    fullKey: "fnl_live_987654321fedcba987654321c7d4",
    environment: "production",
    scopes: ["read:experiments", "write:experiments"],
    created: "Dec 1, 2025",
    lastUsed: "Yesterday",
  },
]

export default function ApiKeysPage() {
  const [showKey, setShowKey] = useState<string | null>(null)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copyKey = (id: string, key: string) => {
    navigator.clipboard.writeText(key)
    setCopiedKey(id)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">API Keys</h1>
          <p className="text-muted-foreground">Manage authentication keys for SDK integration</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Create Key
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create API Key</DialogTitle>
              <DialogDescription>Generate a new API key for SDK authentication</DialogDescription>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Key Name</Label>
                <Input placeholder="e.g., Production SDK" />
              </div>
              <div className="space-y-2">
                <Label>Environment</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select environment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="production">Production</SelectItem>
                    <SelectItem value="staging">Staging</SelectItem>
                    <SelectItem value="development">Development</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Permissions</Label>
                <div className="space-y-2">
                  {["read:experiments", "write:experiments", "read:flags", "write:flags", "write:events"].map(
                    (scope) => (
                      <label key={scope} className="flex items-center gap-2">
                        <input type="checkbox" className="rounded border-border" />
                        <code className="text-sm">{scope}</code>
                      </label>
                    ),
                  )}
                </div>
              </div>
              <Button className="w-full">Generate Key</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Info */}
      <Card className="bg-primary/5 border-primary/20">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Key className="h-5 w-5 text-primary mt-0.5" />
            <div>
              <p className="font-medium">Keep your API keys secure</p>
              <p className="text-sm text-muted-foreground">
                Never expose your API keys in client-side code or public repositories. Use environment variables and
                server-side requests.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Keys List */}
      <div className="space-y-4">
        {apiKeys.map((key) => (
          <Card key={key.id}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CardTitle className="text-lg">{key.name}</CardTitle>
                  <Badge variant="outline">{key.environment}</Badge>
                </div>
                <Button variant="ghost" size="icon" className="text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
              <CardDescription>Created {key.created}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="flex-1 font-mono text-sm bg-secondary/50 px-3 py-2 rounded-md">
                  {showKey === key.id ? key.fullKey : key.keyPreview}
                </div>
                <Button variant="ghost" size="icon" onClick={() => setShowKey(showKey === key.id ? null : key.id)}>
                  {showKey === key.id ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
                <Button variant="ghost" size="icon" onClick={() => copyKey(key.id, key.fullKey)}>
                  {copiedKey === key.id ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>

              <div className="flex flex-wrap gap-2">
                {key.scopes.map((scope) => (
                  <Badge key={scope} variant="secondary" className="font-mono text-xs">
                    {scope}
                  </Badge>
                ))}
              </div>

              <div className="text-sm text-muted-foreground">Last used: {key.lastUsed}</div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
