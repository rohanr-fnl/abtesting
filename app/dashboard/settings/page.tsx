"use client"

import { useState } from "react"
import { mockWorkspace } from "@/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Save, Building2, Bell, Sliders, Trash2, CreditCard } from "lucide-react"

export default function SettingsPage() {
  const [workspace, setWorkspace] = useState(mockWorkspace)
  const [hasChanges, setHasChanges] = useState(false)

  const updateSetting = (key: string, value: unknown) => {
    setWorkspace((prev) => ({
      ...prev,
      settings: { ...prev.settings, [key]: value },
    }))
    setHasChanges(true)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground">Manage your workspace configuration</p>
        </div>
        {hasChanges && (
          <Button onClick={() => setHasChanges(false)}>
            <Save className="mr-2 h-4 w-4" />
            Save Changes
          </Button>
        )}
      </div>

      <Tabs defaultValue="general" className="space-y-6">
        <TabsList className="bg-background/50 border border-border/50">
          <TabsTrigger value="general" className="data-[state=active]:bg-primary/20">
            <Building2 className="mr-2 h-4 w-4" />
            General
          </TabsTrigger>
          <TabsTrigger value="experiments" className="data-[state=active]:bg-primary/20">
            <Sliders className="mr-2 h-4 w-4" />
            Experiments
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-primary/20">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </TabsTrigger>
          <TabsTrigger value="billing" className="data-[state=active]:bg-primary/20">
            <CreditCard className="mr-2 h-4 w-4" />
            Billing
          </TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>Workspace Information</CardTitle>
              <CardDescription>Basic information about your workspace</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Workspace Name</Label>
                  <Input
                    id="name"
                    value={workspace.name}
                    onChange={(e) => {
                      setWorkspace((prev) => ({ ...prev, name: e.target.value }))
                      setHasChanges(true)
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="slug">Workspace URL</Label>
                  <div className="flex">
                    <span className="inline-flex items-center rounded-l-md border border-r-0 border-border bg-muted px-3 text-sm text-muted-foreground">
                      aurasense.io/
                    </span>
                    <Input
                      id="slug"
                      value={workspace.slug}
                      onChange={(e) => {
                        setWorkspace((prev) => ({ ...prev, slug: e.target.value }))
                        setHasChanges(true)
                      }}
                      className="rounded-l-none"
                    />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="timezone">Timezone</Label>
                <Select value={workspace.settings.timezone} onValueChange={(value) => updateSetting("timezone", value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/New_York">Eastern Time (ET)</SelectItem>
                    <SelectItem value="America/Chicago">Central Time (CT)</SelectItem>
                    <SelectItem value="America/Denver">Mountain Time (MT)</SelectItem>
                    <SelectItem value="America/Los_Angeles">Pacific Time (PT)</SelectItem>
                    <SelectItem value="Europe/London">London (GMT)</SelectItem>
                    <SelectItem value="Europe/Paris">Paris (CET)</SelectItem>
                    <SelectItem value="Asia/Tokyo">Tokyo (JST)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card className="border-red-500/20 bg-red-500/5">
            <CardHeader>
              <CardTitle className="text-red-400">Danger Zone</CardTitle>
              <CardDescription>Irreversible and destructive actions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-lg border border-red-500/20 bg-background/50 p-4">
                <div>
                  <p className="font-medium">Delete Workspace</p>
                  <p className="text-sm text-muted-foreground">Permanently delete this workspace and all its data</p>
                </div>
                <Button variant="destructive">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="experiments" className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>Default Settings</CardTitle>
              <CardDescription>Configure default values for new experiments</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Default Traffic Allocation</Label>
                    <p className="text-sm text-muted-foreground">Initial traffic percentage for new experiments</p>
                  </div>
                  <span className="text-2xl font-bold text-primary">
                    {workspace.settings.defaultTrafficAllocation}%
                  </span>
                </div>
                <Slider
                  value={[workspace.settings.defaultTrafficAllocation]}
                  onValueChange={([value]) => updateSetting("defaultTrafficAllocation", value)}
                  max={100}
                  step={5}
                  className="py-2"
                />
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label>Statistical Confidence Threshold</Label>
                    <p className="text-sm text-muted-foreground">Minimum confidence level to declare a winner</p>
                  </div>
                  <span className="text-2xl font-bold text-primary">{workspace.settings.confidenceThreshold}%</span>
                </div>
                <Slider
                  value={[workspace.settings.confidenceThreshold]}
                  onValueChange={([value]) => updateSetting("confidenceThreshold", value)}
                  min={80}
                  max={99}
                  step={1}
                  className="py-2"
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border/50 bg-background/30 p-4">
                <div>
                  <Label>Auto-stop Experiments</Label>
                  <p className="text-sm text-muted-foreground">
                    Automatically stop experiments when statistical significance is reached
                  </p>
                </div>
                <Switch
                  checked={workspace.settings.autoStopExperiments}
                  onCheckedChange={(checked) => updateSetting("autoStopExperiments", checked)}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose when and how you want to be notified</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border border-border/50 bg-background/30 p-4">
                <div>
                  <Label>Experiment Completed</Label>
                  <p className="text-sm text-muted-foreground">Get notified when an experiment finishes</p>
                </div>
                <Switch
                  checked={workspace.settings.notifyOnComplete}
                  onCheckedChange={(checked) => updateSetting("notifyOnComplete", checked)}
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border/50 bg-background/30 p-4">
                <div>
                  <Label>Statistical Significance Reached</Label>
                  <p className="text-sm text-muted-foreground">Get notified when an experiment reaches significance</p>
                </div>
                <Switch
                  checked={workspace.settings.notifyOnSignificance}
                  onCheckedChange={(checked) => updateSetting("notifyOnSignificance", checked)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="webhook">Slack Webhook URL</Label>
                <Input
                  id="webhook"
                  placeholder="https://hooks.slack.com/services/..."
                  value={workspace.settings.webhookUrl}
                  onChange={(e) => updateSetting("webhookUrl", e.target.value)}
                />
                <p className="text-xs text-muted-foreground">
                  Connect Slack to receive notifications in your team channel
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>Current Plan</CardTitle>
              <CardDescription>Your workspace subscription details</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between rounded-lg border border-primary/30 bg-primary/5 p-6">
                <div className="flex items-center gap-4">
                  <div className="rounded-lg bg-primary/20 p-3">
                    <CreditCard className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-xl font-bold">{workspace.plan} Plan</h3>
                      <Badge className="bg-primary/20 text-primary border-primary/30">Active</Badge>
                    </div>
                    <p className="text-muted-foreground">$79/month, billed annually</p>
                  </div>
                </div>
                <Button variant="outline">Upgrade Plan</Button>
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                <div className="rounded-lg border border-border/50 bg-background/30 p-4 text-center">
                  <p className="text-3xl font-bold">25</p>
                  <p className="text-sm text-muted-foreground">Experiments</p>
                  <p className="text-xs text-muted-foreground mt-1">18 used</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-background/30 p-4 text-center">
                  <p className="text-3xl font-bold">500K</p>
                  <p className="text-sm text-muted-foreground">Monthly Events</p>
                  <p className="text-xs text-muted-foreground mt-1">342K used</p>
                </div>
                <div className="rounded-lg border border-border/50 bg-background/30 p-4 text-center">
                  <p className="text-3xl font-bold">10</p>
                  <p className="text-sm text-muted-foreground">Team Members</p>
                  <p className="text-xs text-muted-foreground mt-1">4 used</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-border/50 bg-card/50">
            <CardHeader>
              <CardTitle>Billing History</CardTitle>
              <CardDescription>View your past invoices and payments</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {[
                  { date: "Dec 1, 2024", amount: "$79.00", status: "Paid" },
                  { date: "Nov 1, 2024", amount: "$79.00", status: "Paid" },
                  { date: "Oct 1, 2024", amount: "$79.00", status: "Paid" },
                ].map((invoice, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-border/50 bg-background/30 p-4"
                  >
                    <div>
                      <p className="font-medium">{invoice.date}</p>
                      <p className="text-sm text-muted-foreground">Pro Plan - Monthly</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant="outline" className="bg-green-500/20 text-green-400 border-green-500/30">
                        {invoice.status}
                      </Badge>
                      <span className="font-medium">{invoice.amount}</span>
                      <Button variant="ghost" size="sm">
                        Download
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
