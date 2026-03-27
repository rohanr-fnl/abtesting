"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { ArrowLeft, Plus, Trash2, GripVertical } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { getProjectById } from "@/lib/mock-data"

export default function NewExperimentPage() {
  const params = useParams()
  const router = useRouter()
  const projectId = params.projectId as string
  const project = getProjectById(projectId)

  const [experiment, setExperiment] = useState({
    name: "",
    key: "",
    description: "",
    traffic: 100,
    primaryMetric: "conversion",
  })

  const [variants, setVariants] = useState([
    { id: "control", name: "Control", traffic: 50 },
    { id: "variant_a", name: "Variant A", traffic: 50 },
  ])

  const [targeting, setTargeting] = useState({
    enabled: false,
    device: "all",
    countries: [] as string[],
  })

  const addVariant = () => {
    const newId = `variant_${String.fromCharCode(97 + variants.length - 1)}`
    const newTraffic = Math.floor(100 / (variants.length + 1))
    const updatedVariants = variants.map((v) => ({ ...v, traffic: newTraffic }))
    updatedVariants.push({
      id: newId,
      name: `Variant ${String.fromCharCode(64 + variants.length)}`,
      traffic: newTraffic,
    })
    setVariants(updatedVariants)
  }

  const removeVariant = (id: string) => {
    if (variants.length <= 2) return
    const filtered = variants.filter((v) => v.id !== id)
    const newTraffic = Math.floor(100 / filtered.length)
    setVariants(filtered.map((v) => ({ ...v, traffic: newTraffic })))
  }

  const updateVariantTraffic = (id: string, traffic: number) => {
    setVariants(variants.map((v) => (v.id === id ? { ...v, traffic } : v)))
  }

  const handleCreate = () => {
    console.log("Creating experiment:", { experiment, variants, targeting, projectId })
    router.push(`/dashboard/projects/${projectId}`)
  }

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h2 className="text-xl font-semibold">Project not found</h2>
        <Button className="mt-4" onClick={() => router.push("/dashboard/projects")}>
          Back to Projects
        </Button>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-6 max-w-3xl">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <Link
          href={`/dashboard/projects/${projectId}`}
          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground w-fit"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {project.name}
        </Link>
        <div>
          <h1 className="text-2xl font-semibold text-foreground">Create New Experiment</h1>
          <p className="text-sm text-muted-foreground mt-1">Set up a new A/B test for {project.name}</p>
        </div>
      </div>

      {/* Basic Info */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Information</CardTitle>
          <CardDescription>Define the name and description of your experiment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Experiment Name</Label>
            <Input
              id="name"
              placeholder="e.g., Homepage Hero Test"
              value={experiment.name}
              onChange={(e) => setExperiment({ ...experiment, name: e.target.value })}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="key">Experiment Key</Label>
            <Input
              id="key"
              placeholder="e.g., homepage_hero_test"
              value={experiment.key}
              onChange={(e) => setExperiment({ ...experiment, key: e.target.value.toLowerCase().replace(/\s+/g, "_") })}
            />
            <p className="text-xs text-muted-foreground">Used in SDK to identify this experiment</p>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe what you're testing and why..."
              value={experiment.description}
              onChange={(e) => setExperiment({ ...experiment, description: e.target.value })}
            />
          </div>
        </CardContent>
      </Card>

      {/* Variants */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Variants</CardTitle>
              <CardDescription>Define the different versions to test</CardDescription>
            </div>
            <Button variant="outline" size="sm" onClick={addVariant}>
              <Plus className="mr-2 h-4 w-4" />
              Add Variant
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {variants.map((variant) => (
            <div key={variant.id} className="flex items-center gap-4 p-4 rounded-lg border bg-muted/30">
              <GripVertical className="h-5 w-5 text-muted-foreground cursor-grab" />
              <div className="flex-1 grid gap-4 sm:grid-cols-2">
                <div className="grid gap-2">
                  <Label>Name</Label>
                  <Input
                    value={variant.name}
                    onChange={(e) =>
                      setVariants(variants.map((v) => (v.id === variant.id ? { ...v, name: e.target.value } : v)))
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Traffic Allocation ({variant.traffic}%)</Label>
                  <Slider
                    value={[variant.traffic]}
                    onValueChange={([value]) => updateVariantTraffic(variant.id, value)}
                    max={100}
                    step={1}
                  />
                </div>
              </div>
              {variants.length > 2 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-muted-foreground hover:text-destructive"
                  onClick={() => removeVariant(variant.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              )}
            </div>
          ))}
          <p className="text-xs text-muted-foreground">
            Total traffic: {variants.reduce((acc, v) => acc + v.traffic, 0)}%
          </p>
        </CardContent>
      </Card>

      {/* Traffic Allocation */}
      <Card>
        <CardHeader>
          <CardTitle>Traffic Allocation</CardTitle>
          <CardDescription>Control how much of your traffic enters this experiment</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-2">
            <div className="flex items-center justify-between">
              <Label>Traffic Percentage</Label>
              <span className="text-sm font-medium">{experiment.traffic}%</span>
            </div>
            <Slider
              value={[experiment.traffic]}
              onValueChange={([value]) => setExperiment({ ...experiment, traffic: value })}
              max={100}
              step={5}
            />
            <p className="text-xs text-muted-foreground">
              {experiment.traffic}% of visitors will be enrolled in this experiment
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Targeting */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Targeting Rules</CardTitle>
              <CardDescription>Define who should see this experiment</CardDescription>
            </div>
            <Switch
              checked={targeting.enabled}
              onCheckedChange={(checked) => setTargeting({ ...targeting, enabled: checked })}
            />
          </div>
        </CardHeader>
        {targeting.enabled && (
          <CardContent className="space-y-4">
            <div className="grid gap-2">
              <Label>Device Type</Label>
              <Select value={targeting.device} onValueChange={(value) => setTargeting({ ...targeting, device: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Devices</SelectItem>
                  <SelectItem value="desktop">Desktop Only</SelectItem>
                  <SelectItem value="mobile">Mobile Only</SelectItem>
                  <SelectItem value="tablet">Tablet Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Success Metrics</CardTitle>
          <CardDescription>Define how you'll measure success</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-2">
            <Label>Primary Metric</Label>
            <Select
              value={experiment.primaryMetric}
              onValueChange={(value) => setExperiment({ ...experiment, primaryMetric: value })}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="conversion">Conversion Rate</SelectItem>
                <SelectItem value="clicks">Click-through Rate</SelectItem>
                <SelectItem value="engagement">Engagement Time</SelectItem>
                <SelectItem value="revenue">Revenue per User</SelectItem>
                <SelectItem value="signup">Sign-up Rate</SelectItem>
                <SelectItem value="purchase">Purchase Rate</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3">
        <Button variant="outline" onClick={() => router.push(`/dashboard/projects/${projectId}`)}>
          Cancel
        </Button>
        <Button variant="outline" onClick={handleCreate}>
          Save as Draft
        </Button>
        <Button onClick={handleCreate} disabled={!experiment.name || !experiment.key}>
          Create & Start
        </Button>
      </div>
    </div>
  )
}
