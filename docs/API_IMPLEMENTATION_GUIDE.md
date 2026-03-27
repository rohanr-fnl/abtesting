# AuraSense A/B Testing Platform - API Implementation Guide

This document outlines how the REST API endpoints integrate with the frontend screens and provides implementation details for connecting the UI to the backend.

---

## Table of Contents

1. [Architecture Overview](#architecture-overview)
2. [Authentication Flow](#authentication-flow)
3. [Dashboard & Home](#dashboard--home)
4. [Projects Management](#projects-management)
5. [Experiments System](#experiments-system)
6. [Feature Flags](#feature-flags)
7. [Analytics & Events](#analytics--events)
8. [Team Management](#team-management)
9. [API Keys Management](#api-keys-management)
10. [Audit Logs](#audit-logs)
11. [Settings](#settings)
12. [SDK Integration](#sdk-integration)
13. [Database Collections](#database-collections)
14. [Error Handling](#error-handling)

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (Next.js)                        │
├─────────────────────────────────────────────────────────────────┤
│  Pages/Components          │  State Management                   │
│  ├── Landing Page          │  ├── SWR for data fetching         │
│  ├── Auth (Login/Signup)   │  ├── React Context for auth        │
│  ├── Dashboard             │  └── Local state for UI            │
│  ├── Projects              │                                     │
│  ├── Experiments           │  API Layer                          │
│  ├── Feature Flags         │  ├── /api/* Route Handlers         │
│  ├── Analytics             │  ├── Server Actions                │
│  ├── Team                  │  └── SDK Client                    │
│  ├── Settings              │                                     │
│  └── Docs                  │                                     │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                         REST API Layer                           │
├─────────────────────────────────────────────────────────────────┤
│  Authentication     │  Core Resources      │  Analytics          │
│  ├── POST /auth/*   │  ├── /projects/*     │  ├── /events/*      │
│  └── JWT Tokens     │  ├── /experiments/*  │  └── /analytics/*   │
│                     │  ├── /flags/*        │                     │
│                     │  └── /api-keys/*     │                     │
└─────────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
┌─────────────────────────────────────────────────────────────────┐
│                      DATABASE (MongoDB)                          │
├─────────────────────────────────────────────────────────────────┤
│  Collections: users, workspaces, projects, experiments,          │
│               featureFlags, events, apiKeys, auditLogs,          │
│               segments, webhooks                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Authentication Flow

### Screens
- `/login` - Login Page
- `/signup` - Registration Page
- `/forgot-password` - Password Recovery

### API Endpoints

| Endpoint | Method | Description | Request Body | Response |
|----------|--------|-------------|--------------|----------|
| `/api/auth/register` | POST | Create new user | `{ email, password, name }` | `{ user, token }` |
| `/api/auth/login` | POST | Authenticate user | `{ email, password }` | `{ user, token }` |
| `/api/auth/logout` | POST | Invalidate session | - | `{ success: true }` |
| `/api/auth/forgot-password` | POST | Send reset email | `{ email }` | `{ success: true }` |
| `/api/auth/reset-password` | POST | Reset password | `{ token, password }` | `{ success: true }` |
| `/api/auth/me` | GET | Get current user | - | `{ user }` |

### Implementation Example

```typescript
// app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { User } from '@/models/User'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()
    
    await connectDB()
    
    const user = await User.findOne({ email })
    if (!user) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }
    
    const isMatch = await bcrypt.compare(password, user.password)
    if (!isMatch) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }
    
    const token = jwt.sign(
      { userId: user._id },
      process.env.JWT_SECRET!,
      { expiresIn: '7d' }
    )
    
    // Create audit log
    await AuditLog.create({
      userId: user._id,
      action: 'user.login',
      resource: { type: 'user', id: user._id },
      metadata: { ip: req.ip, userAgent: req.headers.get('user-agent') }
    })
    
    return NextResponse.json({
      user: { id: user._id, email: user.email, name: user.name },
      token
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
```

### Frontend Integration

```typescript
// lib/auth.ts
export async function login(email: string, password: string) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  
  if (!res.ok) {
    const error = await res.json()
    throw new Error(error.message)
  }
  
  const data = await res.json()
  
  // Store token in httpOnly cookie (set by API) or localStorage
  localStorage.setItem('token', data.token)
  
  return data.user
}
```

---

## Dashboard & Home

### Screen
- `/dashboard` - Main Dashboard

### API Endpoints

| Endpoint | Method | Description | Response |
|----------|--------|-------------|----------|
| `/api/dashboard/stats` | GET | Get overview statistics | `{ totalExperiments, activeExperiments, totalFlags, avgConversion }` |
| `/api/dashboard/recent-experiments` | GET | Get recent experiments | `{ experiments: Experiment[] }` |
| `/api/dashboard/activity` | GET | Get activity feed | `{ activities: Activity[] }` |
| `/api/dashboard/conversion-trend` | GET | Get conversion data | `{ data: ChartData[] }` |

### Data Flow

```
Dashboard Page Load
       │
       ├──► GET /api/dashboard/stats ──────────► StatsCards Component
       │
       ├──► GET /api/dashboard/recent-experiments ──► RecentExperiments Component
       │
       ├──► GET /api/dashboard/activity ────────► ActivityFeed Component
       │
       └──► GET /api/dashboard/conversion-trend ──► ConversionChart Component
```

### Implementation Example

```typescript
// app/api/dashboard/stats/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { Experiment, FeatureFlag, Event } from '@/models'
import { authenticate } from '@/lib/auth-middleware'

export async function GET(req: NextRequest) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  await connectDB()
  
  // Get user's workspace projects
  const projectIds = await Project.find({ 
    workspaceId: user.workspaceId 
  }).distinct('_id')
  
  const [
    totalExperiments,
    activeExperiments,
    totalFlags,
    activeFlags,
    conversionData
  ] = await Promise.all([
    Experiment.countDocuments({ projectId: { $in: projectIds } }),
    Experiment.countDocuments({ 
      projectId: { $in: projectIds }, 
      status: 'running' 
    }),
    FeatureFlag.countDocuments({ projectId: { $in: projectIds } }),
    FeatureFlag.countDocuments({ 
      projectId: { $in: projectIds }, 
      enabled: true 
    }),
    Event.aggregate([
      { $match: { projectId: { $in: projectIds }, type: 'conversion' } },
      { $group: { _id: null, rate: { $avg: '$value' } } }
    ])
  ])
  
  return NextResponse.json({
    totalExperiments,
    activeExperiments,
    totalFlags,
    activeFlags,
    avgConversionRate: conversionData[0]?.rate || 0
  })
}
```

### Frontend with SWR

```typescript
// hooks/use-dashboard-stats.ts
import useSWR from 'swr'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export function useDashboardStats() {
  const { data, error, isLoading, mutate } = useSWR(
    '/api/dashboard/stats',
    fetcher,
    { refreshInterval: 30000 } // Refresh every 30 seconds
  )
  
  return {
    stats: data,
    isLoading,
    isError: error,
    refresh: mutate
  }
}

// components/dashboard/stats-cards.tsx
'use client'
import { useDashboardStats } from '@/hooks/use-dashboard-stats'

export function StatsCards() {
  const { stats, isLoading } = useDashboardStats()
  
  if (isLoading) return <StatsCardsSkeleton />
  
  return (
    <div className="grid grid-cols-4 gap-4">
      <StatCard title="Total Experiments" value={stats.totalExperiments} />
      <StatCard title="Active Experiments" value={stats.activeExperiments} />
      <StatCard title="Feature Flags" value={stats.totalFlags} />
      <StatCard title="Avg. Conversion" value={`${stats.avgConversionRate}%`} />
    </div>
  )
}
```

---

## Projects Management

### Screens
- `/dashboard/projects` - Projects List
- `/dashboard/projects/[projectId]` - Project Detail
- `/dashboard/projects/[projectId]/settings` - Project Settings

### API Endpoints

| Endpoint | Method | Description | Request/Response |
|----------|--------|-------------|------------------|
| `/api/projects` | GET | List all projects | `{ projects: Project[] }` |
| `/api/projects` | POST | Create project | `{ name, description, color }` → `{ project }` |
| `/api/projects/[id]` | GET | Get project detail | `{ project, experiments, flags }` |
| `/api/projects/[id]` | PATCH | Update project | `{ name?, description?, color? }` → `{ project }` |
| `/api/projects/[id]` | DELETE | Delete project | `{ success: true }` |
| `/api/projects/[id]/stats` | GET | Get project stats | `{ stats }` |

### MongoDB Schema

```typescript
// models/Project.ts
import mongoose from 'mongoose'

const ProjectSchema = new mongoose.Schema({
  name: { type: String, required: true },
  key: { type: String, required: true, unique: true },
  description: String,
  color: { type: String, default: '#8B5CF6' },
  workspaceId: { type: mongoose.Schema.Types.ObjectId, ref: 'Workspace', required: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  settings: {
    defaultTrafficAllocation: { type: Number, default: 100 },
    confidenceThreshold: { type: Number, default: 95 }
  }
}, { timestamps: true })

// Indexes
ProjectSchema.index({ workspaceId: 1, key: 1 }, { unique: true })
ProjectSchema.index({ createdAt: -1 })

export const Project = mongoose.models.Project || mongoose.model('Project', ProjectSchema)
```

### API Implementation

```typescript
// app/api/projects/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { Project } from '@/models/Project'
import { authenticate } from '@/lib/auth-middleware'
import { generateKey } from '@/lib/utils'

export async function GET(req: NextRequest) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  await connectDB()
  
  const projects = await Project.find({ workspaceId: user.workspaceId })
    .sort({ createdAt: -1 })
    .lean()
  
  // Get experiment and flag counts for each project
  const projectsWithCounts = await Promise.all(
    projects.map(async (project) => {
      const [experimentCount, flagCount] = await Promise.all([
        Experiment.countDocuments({ projectId: project._id }),
        FeatureFlag.countDocuments({ projectId: project._id })
      ])
      return { ...project, experimentCount, flagCount }
    })
  )
  
  return NextResponse.json({ projects: projectsWithCounts })
}

export async function POST(req: NextRequest) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const { name, description, color } = await req.json()
  
  if (!name) {
    return NextResponse.json({ error: 'Name is required' }, { status: 400 })
  }
  
  await connectDB()
  
  const project = await Project.create({
    name,
    key: generateKey(name),
    description,
    color,
    workspaceId: user.workspaceId,
    createdBy: user._id
  })
  
  // Create audit log
  await AuditLog.create({
    userId: user._id,
    workspaceId: user.workspaceId,
    projectId: project._id,
    action: 'project.created',
    resource: { type: 'project', id: project._id, name: project.name }
  })
  
  return NextResponse.json({ project }, { status: 201 })
}
```

### Frontend Integration

```typescript
// hooks/use-projects.ts
import useSWR from 'swr'

export function useProjects() {
  const { data, error, isLoading, mutate } = useSWR('/api/projects')
  
  const createProject = async (projectData: CreateProjectInput) => {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(projectData)
    })
    
    if (!res.ok) throw new Error('Failed to create project')
    
    const { project } = await res.json()
    mutate() // Refresh the list
    return project
  }
  
  return {
    projects: data?.projects || [],
    isLoading,
    isError: error,
    createProject,
    refresh: mutate
  }
}
```

---

## Experiments System

### Screens
- `/dashboard/projects/[projectId]` - Experiments Tab
- `/dashboard/projects/[projectId]/new-experiment` - Create Experiment
- `/dashboard/projects/[projectId]/experiments/[experimentId]` - Experiment Detail

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/projects/[projectId]/experiments` | GET | List experiments |
| `/api/projects/[projectId]/experiments` | POST | Create experiment |
| `/api/experiments/[id]` | GET | Get experiment detail |
| `/api/experiments/[id]` | PATCH | Update experiment |
| `/api/experiments/[id]` | DELETE | Delete experiment |
| `/api/experiments/[id]/start` | POST | Start experiment |
| `/api/experiments/[id]/pause` | POST | Pause experiment |
| `/api/experiments/[id]/stop` | POST | Stop experiment |
| `/api/experiments/[id]/results` | GET | Get experiment results |
| `/api/experiments/[id]/variants/[variantId]/stats` | GET | Get variant statistics |

### Data Types

```typescript
// types/experiment.ts
export interface Experiment {
  _id: string
  projectId: string
  name: string
  key: string
  description?: string
  hypothesis?: string
  status: 'draft' | 'running' | 'paused' | 'completed'
  variants: Variant[]
  trafficAllocation: number
  targeting: TargetingRules
  metrics: Metric[]
  schedule?: {
    startDate?: Date
    endDate?: Date
  }
  results?: ExperimentResults
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

export interface Variant {
  id: string
  name: string
  key: string
  weight: number
  isControl: boolean
  payload?: Record<string, any>
}

export interface TargetingRules {
  segments?: string[]
  conditions?: {
    attribute: string
    operator: 'equals' | 'contains' | 'gt' | 'lt' | 'in'
    value: any
  }[]
}

export interface Metric {
  id: string
  name: string
  type: 'conversion' | 'revenue' | 'engagement' | 'custom'
  eventName: string
  isPrimary: boolean
}

export interface ExperimentResults {
  winner?: string
  confidence: number
  variants: {
    variantId: string
    visitors: number
    conversions: number
    conversionRate: number
    improvement: number
    confidence: number
  }[]
}
```

### Create Experiment API

```typescript
// app/api/projects/[projectId]/experiments/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { Experiment, Project } from '@/models'
import { authenticate } from '@/lib/auth-middleware'
import { generateKey } from '@/lib/utils'

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ projectId: string }> }
) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const { projectId } = await params
  const body = await req.json()
  
  await connectDB()
  
  // Verify project access
  const project = await Project.findOne({
    _id: projectId,
    workspaceId: user.workspaceId
  })
  
  if (!project) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 })
  }
  
  // Validate variants
  if (!body.variants || body.variants.length < 2) {
    return NextResponse.json(
      { error: 'At least 2 variants are required' },
      { status: 400 }
    )
  }
  
  // Ensure weights sum to 100
  const totalWeight = body.variants.reduce((sum: number, v: any) => sum + v.weight, 0)
  if (totalWeight !== 100) {
    return NextResponse.json(
      { error: 'Variant weights must sum to 100' },
      { status: 400 }
    )
  }
  
  const experiment = await Experiment.create({
    projectId,
    name: body.name,
    key: generateKey(body.name),
    description: body.description,
    hypothesis: body.hypothesis,
    status: 'draft',
    variants: body.variants.map((v: any, i: number) => ({
      id: `var_${Date.now()}_${i}`,
      name: v.name,
      key: generateKey(v.name),
      weight: v.weight,
      isControl: i === 0,
      payload: v.payload
    })),
    trafficAllocation: body.trafficAllocation || 100,
    targeting: body.targeting || {},
    metrics: body.metrics || [],
    createdBy: user._id
  })
  
  // Create audit log
  await AuditLog.create({
    userId: user._id,
    workspaceId: user.workspaceId,
    projectId,
    action: 'experiment.created',
    resource: { type: 'experiment', id: experiment._id, name: experiment.name }
  })
  
  return NextResponse.json({ experiment }, { status: 201 })
}
```

### Experiment Results API

```typescript
// app/api/experiments/[id]/results/route.ts
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const { id } = await params
  
  await connectDB()
  
  const experiment = await Experiment.findById(id)
  if (!experiment) {
    return NextResponse.json({ error: 'Experiment not found' }, { status: 404 })
  }
  
  // Aggregate event data for each variant
  const variantResults = await Promise.all(
    experiment.variants.map(async (variant: any) => {
      const [exposures, conversions] = await Promise.all([
        Event.countDocuments({
          experimentId: id,
          variantId: variant.id,
          type: 'exposure'
        }),
        Event.countDocuments({
          experimentId: id,
          variantId: variant.id,
          type: 'conversion'
        })
      ])
      
      const conversionRate = exposures > 0 ? (conversions / exposures) * 100 : 0
      
      return {
        variantId: variant.id,
        variantName: variant.name,
        isControl: variant.isControl,
        visitors: exposures,
        conversions,
        conversionRate: Math.round(conversionRate * 100) / 100
      }
    })
  )
  
  // Calculate improvement vs control
  const control = variantResults.find(v => v.isControl)
  const resultsWithImprovement = variantResults.map(v => ({
    ...v,
    improvement: control && !v.isControl
      ? ((v.conversionRate - control.conversionRate) / control.conversionRate) * 100
      : 0
  }))
  
  // Calculate statistical significance (simplified)
  const confidence = calculateStatisticalSignificance(resultsWithImprovement)
  
  // Determine winner if confidence > 95%
  const winner = confidence >= 95
    ? resultsWithImprovement.reduce((best, curr) => 
        curr.conversionRate > best.conversionRate ? curr : best
      ).variantId
    : null
  
  return NextResponse.json({
    experimentId: id,
    status: experiment.status,
    variants: resultsWithImprovement,
    confidence,
    winner,
    sampleSize: resultsWithImprovement.reduce((sum, v) => sum + v.visitors, 0)
  })
}
```

### Frontend - Create Experiment Form

```typescript
// components/experiments/create-experiment-form.tsx
'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Slider } from '@/components/ui/slider'

interface CreateExperimentFormProps {
  projectId: string
}

export function CreateExperimentForm({ projectId }: CreateExperimentFormProps) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    hypothesis: '',
    variants: [
      { name: 'Control', weight: 50 },
      { name: 'Variant A', weight: 50 }
    ],
    trafficAllocation: 100,
    metrics: []
  })
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const res = await fetch(`/api/projects/${projectId}/experiments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      
      if (!res.ok) {
        const error = await res.json()
        throw new Error(error.message)
      }
      
      const { experiment } = await res.json()
      router.push(`/dashboard/projects/${projectId}/experiments/${experiment._id}`)
    } catch (error) {
      console.error('Failed to create experiment:', error)
    } finally {
      setIsSubmitting(false)
    }
  }
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Form fields */}
    </form>
  )
}
```

---

## Feature Flags

### Screens
- `/dashboard/projects/[projectId]` - Flags Tab
- `/dashboard/flags` - All Flags (across projects)

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/projects/[projectId]/flags` | GET | List project flags |
| `/api/projects/[projectId]/flags` | POST | Create flag |
| `/api/flags/[id]` | GET | Get flag detail |
| `/api/flags/[id]` | PATCH | Update flag |
| `/api/flags/[id]` | DELETE | Delete flag |
| `/api/flags/[id]/toggle` | POST | Toggle flag on/off |
| `/api/flags/[id]/rules` | PUT | Update targeting rules |

### Data Types

```typescript
// types/feature-flag.ts
export interface FeatureFlag {
  _id: string
  projectId: string
  name: string
  key: string
  description?: string
  enabled: boolean
  type: 'boolean' | 'string' | 'number' | 'json'
  defaultValue: any
  rules: TargetingRule[]
  rolloutPercentage: number
  environments: {
    development: boolean
    staging: boolean
    production: boolean
  }
  tags: string[]
  createdBy: string
  createdAt: Date
  updatedAt: Date
}

export interface TargetingRule {
  id: string
  name: string
  conditions: {
    attribute: string
    operator: string
    value: any
  }[]
  value: any
  percentage: number
  priority: number
}
```

### Toggle Flag API

```typescript
// app/api/flags/[id]/toggle/route.ts
export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const { id } = await params
  const { enabled } = await req.json()
  
  await connectDB()
  
  const flag = await FeatureFlag.findByIdAndUpdate(
    id,
    { enabled, updatedAt: new Date() },
    { new: true }
  )
  
  if (!flag) {
    return NextResponse.json({ error: 'Flag not found' }, { status: 404 })
  }
  
  // Create audit log
  await AuditLog.create({
    userId: user._id,
    projectId: flag.projectId,
    action: enabled ? 'flag.enabled' : 'flag.disabled',
    resource: { type: 'flag', id: flag._id, name: flag.name }
  })
  
  return NextResponse.json({ flag })
}
```

---

## Analytics & Events

### Screens
- `/dashboard/analytics` - Global Analytics
- `/dashboard/projects/[projectId]/experiments/[experimentId]` - Experiment Analytics

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/analytics/overview` | GET | Get analytics overview |
| `/api/analytics/conversion-trend` | GET | Get conversion trend data |
| `/api/analytics/funnel` | GET | Get funnel data |
| `/api/analytics/segments` | GET | Get segment breakdown |
| `/api/events` | POST | Track event (SDK endpoint) |
| `/api/events/batch` | POST | Batch track events |

### Track Event API (SDK Endpoint)

```typescript
// app/api/events/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { Event, Project, Experiment } from '@/models'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const { projectId, userId, sessionId, type, name, properties, experimentId, variantId } = body
    
    // Validate required fields
    if (!projectId || !type || !name) {
      return NextResponse.json(
        { error: 'Missing required fields: projectId, type, name' },
        { status: 400 }
      )
    }
    
    await connectDB()
    
    // Verify project exists
    const project = await Project.findOne({ key: projectId })
    if (!project) {
      return NextResponse.json({ error: 'Invalid project' }, { status: 404 })
    }
    
    // Create event
    const event = await Event.create({
      projectId: project._id,
      userId,
      sessionId,
      type,
      name,
      properties,
      experimentId,
      variantId,
      timestamp: new Date(),
      context: {
        userAgent: req.headers.get('user-agent'),
        ip: req.ip,
        url: properties?.url
      }
    })
    
    return NextResponse.json({ success: true, eventId: event._id })
  } catch (error) {
    console.error('Event tracking error:', error)
    return NextResponse.json(
      { error: 'Failed to track event' },
      { status: 500 }
    )
  }
}
```

### Batch Events API

```typescript
// app/api/events/batch/route.ts
export async function POST(req: NextRequest) {
  try {
    const { events } = await req.json()
    
    if (!Array.isArray(events) || events.length === 0) {
      return NextResponse.json(
        { error: 'Events array is required' },
        { status: 400 }
      )
    }
    
    if (events.length > 100) {
      return NextResponse.json(
        { error: 'Maximum 100 events per batch' },
        { status: 400 }
      )
    }
    
    await connectDB()
    
    const results = await Event.insertMany(
      events.map(event => ({
        ...event,
        timestamp: event.timestamp || new Date()
      })),
      { ordered: false }
    )
    
    return NextResponse.json({
      success: true,
      processed: results.length
    })
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to process batch' },
      { status: 500 }
    )
  }
}
```

---

## Team Management

### Screen
- `/dashboard/team` - Team Members

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/team` | GET | List team members |
| `/api/team/invite` | POST | Invite member |
| `/api/team/[id]` | PATCH | Update member role |
| `/api/team/[id]` | DELETE | Remove member |
| `/api/team/invitations` | GET | List pending invitations |
| `/api/team/invitations/[id]/resend` | POST | Resend invitation |
| `/api/team/invitations/[id]/cancel` | DELETE | Cancel invitation |

### Data Types

```typescript
// types/team.ts
export interface TeamMember {
  _id: string
  userId: string
  user: {
    name: string
    email: string
    avatar?: string
  }
  workspaceId: string
  role: 'owner' | 'admin' | 'developer' | 'viewer'
  joinedAt: Date
  lastActiveAt?: Date
}

export interface Invitation {
  _id: string
  email: string
  role: 'admin' | 'developer' | 'viewer'
  workspaceId: string
  invitedBy: string
  status: 'pending' | 'accepted' | 'expired'
  expiresAt: Date
  createdAt: Date
}
```

### Invite Member API

```typescript
// app/api/team/invite/route.ts
export async function POST(req: NextRequest) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  // Check if user has permission to invite
  const membership = await WorkspaceMember.findOne({
    userId: user._id,
    workspaceId: user.workspaceId,
    role: { $in: ['owner', 'admin'] }
  })
  
  if (!membership) {
    return NextResponse.json(
      { error: 'You do not have permission to invite members' },
      { status: 403 }
    )
  }
  
  const { email, role } = await req.json()
  
  // Check if user already exists in workspace
  const existingUser = await User.findOne({ email })
  if (existingUser) {
    const existingMember = await WorkspaceMember.findOne({
      userId: existingUser._id,
      workspaceId: user.workspaceId
    })
    if (existingMember) {
      return NextResponse.json(
        { error: 'User is already a member of this workspace' },
        { status: 400 }
      )
    }
  }
  
  // Create invitation
  const invitation = await Invitation.create({
    email,
    role,
    workspaceId: user.workspaceId,
    invitedBy: user._id,
    expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
  })
  
  // Send invitation email
  await sendInvitationEmail(email, invitation)
  
  // Create audit log
  await AuditLog.create({
    userId: user._id,
    workspaceId: user.workspaceId,
    action: 'team.invited',
    resource: { type: 'invitation', email, role }
  })
  
  return NextResponse.json({ invitation }, { status: 201 })
}
```

---

## API Keys Management

### Screen
- `/dashboard/api-keys` - API Keys

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/api-keys` | GET | List API keys |
| `/api/api-keys` | POST | Create API key |
| `/api/api-keys/[id]` | DELETE | Revoke API key |
| `/api/api-keys/[id]/regenerate` | POST | Regenerate key |

### Data Types

```typescript
// types/api-key.ts
export interface ApiKey {
  _id: string
  name: string
  key: string // Only shown once on creation, stored as hash
  keyPrefix: string // First 8 chars for identification
  workspaceId: string
  projectId?: string // Optional: scope to specific project
  scopes: ('read' | 'write' | 'admin')[]
  environment: 'development' | 'staging' | 'production'
  lastUsedAt?: Date
  expiresAt?: Date
  createdBy: string
  createdAt: Date
}
```

### Create API Key

```typescript
// app/api/api-keys/route.ts
import crypto from 'crypto'
import bcrypt from 'bcryptjs'

export async function POST(req: NextRequest) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const { name, environment, scopes, projectId, expiresAt } = await req.json()
  
  // Generate a secure API key
  const rawKey = `as_${environment.slice(0, 4)}_${crypto.randomBytes(24).toString('hex')}`
  const keyHash = await bcrypt.hash(rawKey, 10)
  
  await connectDB()
  
  const apiKey = await ApiKey.create({
    name,
    keyHash,
    keyPrefix: rawKey.slice(0, 12),
    workspaceId: user.workspaceId,
    projectId,
    scopes,
    environment,
    expiresAt,
    createdBy: user._id
  })
  
  // Create audit log
  await AuditLog.create({
    userId: user._id,
    workspaceId: user.workspaceId,
    action: 'apikey.created',
    resource: { type: 'apiKey', id: apiKey._id, name }
  })
  
  // Return the raw key only once
  return NextResponse.json({
    apiKey: {
      _id: apiKey._id,
      name: apiKey.name,
      key: rawKey, // Only returned on creation
      keyPrefix: apiKey.keyPrefix,
      environment: apiKey.environment,
      scopes: apiKey.scopes,
      createdAt: apiKey.createdAt
    }
  }, { status: 201 })
}
```

---

## Audit Logs

### Screen
- `/dashboard/audit` - Audit Logs

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/audit-logs` | GET | List audit logs (with filters) |
| `/api/audit-logs/[id]` | GET | Get log detail |
| `/api/audit-logs/export` | GET | Export logs as CSV |

### Query Parameters

```
GET /api/audit-logs?
  page=1
  &limit=50
  &action=experiment.created
  &projectId=proj_xxx
  &userId=user_xxx
  &startDate=2024-01-01
  &endDate=2024-12-31
```

### API Implementation

```typescript
// app/api/audit-logs/route.ts
export async function GET(req: NextRequest) {
  const user = await authenticate(req)
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  
  const { searchParams } = new URL(req.url)
  const page = parseInt(searchParams.get('page') || '1')
  const limit = parseInt(searchParams.get('limit') || '50')
  const action = searchParams.get('action')
  const projectId = searchParams.get('projectId')
  const startDate = searchParams.get('startDate')
  const endDate = searchParams.get('endDate')
  
  await connectDB()
  
  // Build query
  const query: any = { workspaceId: user.workspaceId }
  
  if (action) query.action = { $regex: action, $options: 'i' }
  if (projectId) query.projectId = projectId
  if (startDate || endDate) {
    query.createdAt = {}
    if (startDate) query.createdAt.$gte = new Date(startDate)
    if (endDate) query.createdAt.$lte = new Date(endDate)
  }
  
  const [logs, total] = await Promise.all([
    AuditLog.find(query)
      .populate('userId', 'name email avatar')
      .populate('projectId', 'name')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    AuditLog.countDocuments(query)
  ])
  
  return NextResponse.json({
    logs,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  })
}
```

---

## Settings

### Screen
- `/dashboard/settings` - Workspace Settings

### API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/settings` | GET | Get workspace settings |
| `/api/settings` | PATCH | Update settings |
| `/api/settings/billing` | GET | Get billing info |
| `/api/settings/billing/upgrade` | POST | Upgrade plan |
| `/api/settings/webhooks` | GET | List webhooks |
| `/api/settings/webhooks` | POST | Create webhook |
| `/api/settings/danger/delete` | DELETE | Delete workspace |

---

## SDK Integration

### Client-Side SDK Endpoints

These endpoints are called by the SDK from client applications:

| Endpoint | Method | Auth | Description |
|----------|--------|------|-------------|
| `/api/sdk/init` | POST | Project ID | Initialize SDK, get flags & experiments |
| `/api/sdk/evaluate` | POST | Project ID | Evaluate feature flag |
| `/api/sdk/assign` | POST | Project ID | Get experiment assignment |
| `/api/sdk/track` | POST | Project ID | Track event |

### SDK Init Response

```typescript
// GET /api/sdk/init?projectId=xxx&userId=xxx
{
  "flags": {
    "new-checkout": true,
    "dark-mode": false,
    "pricing-tier": "premium"
  },
  "experiments": {
    "checkout-button-color": {
      "experimentId": "exp_xxx",
      "variantId": "var_xxx",
      "variantKey": "blue",
      "payload": { "color": "#3B82F6" }
    }
  },
  "userId": "user_xxx",
  "sessionId": "sess_xxx"
}
```

### SDK Implementation

```typescript
// app/api/sdk/init/route.ts
export async function POST(req: NextRequest) {
  const { projectId, userId, attributes } = await req.json()
  
  if (!projectId) {
    return NextResponse.json({ error: 'Project ID required' }, { status: 400 })
  }
  
  await connectDB()
  
  const project = await Project.findOne({ key: projectId })
  if (!project) {
    return NextResponse.json({ error: 'Invalid project' }, { status: 404 })
  }
  
  // Get all enabled flags
  const flags = await FeatureFlag.find({
    projectId: project._id,
    enabled: true
  })
  
  // Get running experiments
  const experiments = await Experiment.find({
    projectId: project._id,
    status: 'running'
  })
  
  // Evaluate flags for user
  const evaluatedFlags: Record<string, any> = {}
  for (const flag of flags) {
    evaluatedFlags[flag.key] = evaluateFlag(flag, userId, attributes)
  }
  
  // Assign user to experiment variants
  const experimentAssignments: Record<string, any> = {}
  for (const exp of experiments) {
    const assignment = assignVariant(exp, userId, attributes)
    if (assignment) {
      experimentAssignments[exp.key] = assignment
      
      // Track exposure
      await Event.create({
        projectId: project._id,
        experimentId: exp._id,
        variantId: assignment.variantId,
        userId,
        type: 'exposure',
        name: 'experiment_exposure',
        timestamp: new Date()
      })
    }
  }
  
  return NextResponse.json({
    flags: evaluatedFlags,
    experiments: experimentAssignments,
    userId,
    sessionId: generateSessionId()
  })
}

// Deterministic variant assignment using hash
function assignVariant(experiment: any, userId: string, attributes: any) {
  // Check targeting rules
  if (!matchesTargeting(experiment.targeting, attributes)) {
    return null
  }
  
  // Check traffic allocation
  const hash = hashString(`${experiment._id}:${userId}`)
  const bucket = hash % 100
  
  if (bucket >= experiment.trafficAllocation) {
    return null // User not in experiment
  }
  
  // Assign to variant based on weights
  let cumulative = 0
  for (const variant of experiment.variants) {
    cumulative += variant.weight
    if (bucket < cumulative) {
      return {
        experimentId: experiment._id,
        variantId: variant.id,
        variantKey: variant.key,
        payload: variant.payload
      }
    }
  }
  
  return null
}
```

---

## Database Collections

### MongoDB Collections Summary

| Collection | Purpose | Key Indexes |
|------------|---------|-------------|
| `users` | User accounts | `email` (unique), `workspaceId` |
| `workspaces` | Organization/team containers | `slug` (unique) |
| `projects` | Project containers for experiments/flags | `workspaceId + key` (unique) |
| `experiments` | A/B test configurations | `projectId + key`, `status` |
| `featureFlags` | Feature flag configurations | `projectId + key` (unique) |
| `events` | Analytics events | `projectId + timestamp`, `experimentId + variantId` |
| `apiKeys` | API authentication keys | `keyPrefix`, `workspaceId` |
| `auditLogs` | Activity audit trail | `workspaceId + createdAt` |
| `segments` | User segment definitions | `workspaceId + key` |
| `webhooks` | Webhook configurations | `workspaceId` |

### Relationships Diagram

```
┌─────────────┐       ┌─────────────┐
│    Users    │──────►│  Workspaces │
└─────────────┘       └──────┬──────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
       ┌──────────┐   ┌──────────┐   ┌──────────┐
       │ Projects │   │ API Keys │   │ Segments │
       └────┬─────┘   └──────────┘   └──────────┘
            │
     ┌──────┴──────┐
     ▼             ▼
┌────────────┐ ┌────────────┐
│ Experiments│ │   Flags    │
└─────┬──────┘ └────────────┘
      │
      ▼
┌────────────┐
│   Events   │
└────────────┘
```

---

## Error Handling

### Standard Error Response

```typescript
// lib/api-error.ts
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public code: string,
    message: string,
    public details?: any
  ) {
    super(message)
  }
}

// Standard error response format
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid request body",
    "details": {
      "field": "email",
      "reason": "Invalid email format"
    }
  }
}
```

### Error Codes

| Code | Status | Description |
|------|--------|-------------|
| `UNAUTHORIZED` | 401 | Missing or invalid authentication |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Invalid request data |
| `CONFLICT` | 409 | Resource already exists |
| `RATE_LIMITED` | 429 | Too many requests |
| `INTERNAL_ERROR` | 500 | Server error |

### Error Handler Middleware

```typescript
// lib/api-handler.ts
import { NextRequest, NextResponse } from 'next/server'
import { ApiError } from './api-error'

type ApiHandler = (req: NextRequest, context?: any) => Promise<NextResponse>

export function withErrorHandler(handler: ApiHandler): ApiHandler {
  return async (req: NextRequest, context?: any) => {
    try {
      return await handler(req, context)
    } catch (error) {
      console.error('API Error:', error)
      
      if (error instanceof ApiError) {
        return NextResponse.json(
          {
            error: {
              code: error.code,
              message: error.message,
              details: error.details
            }
          },
          { status: error.statusCode }
        )
      }
      
      return NextResponse.json(
        {
          error: {
            code: 'INTERNAL_ERROR',
            message: 'An unexpected error occurred'
          }
        },
        { status: 500 }
      )
    }
  }
}
```

---

## Configuration

This application uses static mock data and does not require any environment variables. All data is stored in `lib/mock-data.ts`.

When implementing the backend, you would typically configure:
- Database connection (MongoDB Atlas, Neon, etc.)
- Authentication secrets
- Email service for invitations
- Analytics services (optional)

Refer to your chosen database provider's documentation for setup instructions.

---

*Document Version: 1.0*  
*Last Updated: January 2026*  
*AuraSense A/B Testing Platform*
