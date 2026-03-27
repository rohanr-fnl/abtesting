"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Database,
  Server,
  Monitor,
  Code2,
  FileJson,
  Layers,
  Copy,
  Check,
  ArrowRight,
  Globe,
  Shield,
  Zap,
} from "lucide-react"

export default function ImplementationGuidePage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const CodeBlock = ({ code, language, id }: { code: string; language: string; id: string }) => (
    <div className="relative group">
      <pre className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 overflow-x-auto text-sm">
        <code className={`language-${language} text-zinc-300`}>{code}</code>
      </pre>
      <Button
        size="icon"
        variant="ghost"
        className="absolute top-2 right-2 h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => copyCode(code, id)}
      >
        {copiedCode === id ? <Check className="h-4 w-4 text-green-500" /> : <Copy className="h-4 w-4" />}
      </Button>
    </div>
  )

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-2">API Implementation Guide</h1>
        <p className="text-muted-foreground text-lg">
          Complete guide for implementing AuraSense backend APIs with frontend screens
        </p>
      </div>

      {/* Architecture Overview */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="h-5 w-5 text-purple-500" />
            Architecture Overview
          </CardTitle>
          <CardDescription>Three-tier architecture for AuraSense platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Monitor className="h-4 w-4 text-blue-500" />
                  Frontend (Next.js)
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-1">
                  <li>• React Components</li>
                  <li>• SWR for data fetching</li>
                  <li>• Server Components</li>
                  <li>• Client-side state</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Server className="h-4 w-4 text-green-500" />
                  API Layer (Route Handlers)
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-1">
                  <li>• RESTful endpoints</li>
                  <li>• Authentication middleware</li>
                  <li>• Validation & error handling</li>
                  <li>• Rate limiting</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-zinc-800/50 border-zinc-700">
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <Database className="h-4 w-4 text-orange-500" />
                  Database (MongoDB)
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground">
                <ul className="space-y-1">
                  <li>• Document collections</li>
                  <li>• Indexes for performance</li>
                  <li>• Aggregation pipelines</li>
                  <li>• TTL for auto-cleanup</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>

      {/* API Endpoints */}
      <Tabs defaultValue="auth" className="space-y-4">
        <TabsList className="bg-zinc-800/50 border border-zinc-700 flex-wrap h-auto gap-1 p-1">
          <TabsTrigger value="auth">Auth</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="experiments">Experiments</TabsTrigger>
          <TabsTrigger value="flags">Flags</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="sdk">SDK</TabsTrigger>
        </TabsList>

        <TabsContent value="auth" className="space-y-4">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-purple-500" />
                Authentication APIs
              </CardTitle>
              <CardDescription>User authentication and session management</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/auth/register</code>
                  <span className="text-muted-foreground text-sm ml-auto">Register new user</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/auth/login</code>
                  <span className="text-muted-foreground text-sm ml-auto">User login</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/auth/logout</code>
                  <span className="text-muted-foreground text-sm ml-auto">User logout</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/auth/me</code>
                  <span className="text-muted-foreground text-sm ml-auto">Get current user</span>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">Frontend Screen: Login Page</h4>
                <CodeBlock
                  id="auth-login"
                  language="typescript"
                  code={`// app/login/page.tsx
async function handleLogin(email: string, password: string) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  })
  
  if (res.ok) {
    const { user, token } = await res.json()
    // Store token in httpOnly cookie (handled by API)
    router.push('/dashboard')
  }
}`}
                />
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">API Route Handler</h4>
                <CodeBlock
                  id="auth-api"
                  language="typescript"
                  code={`// app/api/auth/login/route.ts
import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { User } from '@/models/User'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

export async function POST(req: Request) {
  await connectDB()
  const { email, password } = await req.json()
  
  const user = await User.findOne({ email })
  if (!user || !await bcrypt.compare(password, user.password)) {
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
  
  const response = NextResponse.json({ user, token })
  response.cookies.set('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7 // 7 days
  })
  
  return response
}`}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="projects" className="space-y-4">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Layers className="h-5 w-5 text-purple-500" />
                Projects APIs
              </CardTitle>
              <CardDescription>Project management endpoints</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/projects</code>
                  <span className="text-muted-foreground text-sm ml-auto">List all projects</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/projects</code>
                  <span className="text-muted-foreground text-sm ml-auto">Create project</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/projects/:id</code>
                  <span className="text-muted-foreground text-sm ml-auto">Get project details</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-yellow-600">PATCH</Badge>
                  <code className="text-sm">/api/projects/:id</code>
                  <span className="text-muted-foreground text-sm ml-auto">Update project</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-red-600">DELETE</Badge>
                  <code className="text-sm">/api/projects/:id</code>
                  <span className="text-muted-foreground text-sm ml-auto">Delete project</span>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">Frontend Screen: Projects List</h4>
                <CodeBlock
                  id="projects-frontend"
                  language="typescript"
                  code={`// hooks/useProjects.ts
import useSWR from 'swr'

export function useProjects() {
  const { data, error, mutate } = useSWR('/api/projects', fetcher)
  
  const createProject = async (project: CreateProjectInput) => {
    const res = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(project)
    })
    const newProject = await res.json()
    mutate([...data, newProject])
    return newProject
  }
  
  return {
    projects: data,
    isLoading: !error && !data,
    error,
    createProject
  }
}

// components/dashboard/projects-content.tsx
export function ProjectsContent() {
  const { projects, isLoading, createProject } = useProjects()
  
  if (isLoading) return <Skeleton />
  
  return (
    <div className="grid grid-cols-3 gap-4">
      {projects.map(project => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </div>
  )
}`}
                />
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">API Route Handler</h4>
                <CodeBlock
                  id="projects-api"
                  language="typescript"
                  code={`// app/api/projects/route.ts
import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import { Project } from '@/models/Project'
import { authMiddleware } from '@/lib/auth'

export async function GET(req: Request) {
  const user = await authMiddleware(req)
  await connectDB()
  
  const projects = await Project.find({
    workspaceId: user.workspaceId
  }).sort({ createdAt: -1 })
  
  return NextResponse.json(projects)
}

export async function POST(req: Request) {
  const user = await authMiddleware(req)
  await connectDB()
  
  const body = await req.json()
  const project = await Project.create({
    ...body,
    workspaceId: user.workspaceId,
    createdBy: user._id
  })
  
  return NextResponse.json(project, { status: 201 })
}`}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="experiments" className="space-y-4">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Zap className="h-5 w-5 text-purple-500" />
                Experiments APIs
              </CardTitle>
              <CardDescription>A/B test experiment management</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/projects/:projectId/experiments</code>
                  <span className="text-muted-foreground text-sm ml-auto">List experiments</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/projects/:projectId/experiments</code>
                  <span className="text-muted-foreground text-sm ml-auto">Create experiment</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/experiments/:id</code>
                  <span className="text-muted-foreground text-sm ml-auto">Get experiment</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-yellow-600">PATCH</Badge>
                  <code className="text-sm">/api/experiments/:id</code>
                  <span className="text-muted-foreground text-sm ml-auto">Update experiment</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/experiments/:id/start</code>
                  <span className="text-muted-foreground text-sm ml-auto">Start experiment</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/experiments/:id/stop</code>
                  <span className="text-muted-foreground text-sm ml-auto">Stop experiment</span>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">Frontend Screen: Create Experiment</h4>
                <CodeBlock
                  id="experiments-create"
                  language="typescript"
                  code={`// app/dashboard/projects/[projectId]/new-experiment/page.tsx
async function handleCreateExperiment(data: ExperimentInput) {
  const res = await fetch(\`/api/projects/\${projectId}/experiments\`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: data.name,
      key: data.key,
      description: data.description,
      variants: data.variants,
      trafficAllocation: data.trafficAllocation,
      targetingRules: data.targetingRules,
      metrics: data.metrics
    })
  })
  
  if (res.ok) {
    const experiment = await res.json()
    router.push(\`/dashboard/projects/\${projectId}\`)
  }
}`}
                />
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">MongoDB Schema</h4>
                <CodeBlock
                  id="experiments-schema"
                  language="typescript"
                  code={`// models/Experiment.ts
import mongoose from 'mongoose'

const VariantSchema = new mongoose.Schema({
  id: String,
  name: String,
  weight: Number,
  payload: mongoose.Schema.Types.Mixed
})

const ExperimentSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project' },
  name: { type: String, required: true },
  key: { type: String, required: true, unique: true },
  description: String,
  status: { 
    type: String, 
    enum: ['draft', 'running', 'paused', 'completed'],
    default: 'draft'
  },
  variants: [VariantSchema],
  trafficAllocation: { type: Number, default: 100 },
  targetingRules: {
    devices: [String],
    countries: [String],
    segments: [String]
  },
  metrics: {
    primary: String,
    secondary: [String]
  },
  results: {
    visitors: Number,
    conversions: Number,
    winner: String,
    confidence: Number
  }
}, { timestamps: true })

ExperimentSchema.index({ projectId: 1, status: 1 })
ExperimentSchema.index({ key: 1 }, { unique: true })

export const Experiment = mongoose.models.Experiment || 
  mongoose.model('Experiment', ExperimentSchema)`}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="flags" className="space-y-4">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Code2 className="h-5 w-5 text-purple-500" />
                Feature Flags APIs
              </CardTitle>
              <CardDescription>Feature flag management endpoints</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/projects/:projectId/flags</code>
                  <span className="text-muted-foreground text-sm ml-auto">List flags</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/projects/:projectId/flags</code>
                  <span className="text-muted-foreground text-sm ml-auto">Create flag</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-yellow-600">PATCH</Badge>
                  <code className="text-sm">/api/flags/:id/toggle</code>
                  <span className="text-muted-foreground text-sm ml-auto">Toggle flag</span>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">Frontend Screen: Flags List</h4>
                <CodeBlock
                  id="flags-frontend"
                  language="typescript"
                  code={`// components/dashboard/flags-content.tsx
export function FlagsContent() {
  const { flags, toggleFlag } = useFlags(projectId)
  
  return (
    <Table>
      <TableBody>
        {flags.map(flag => (
          <TableRow key={flag.id}>
            <TableCell>{flag.name}</TableCell>
            <TableCell>
              <code>{flag.key}</code>
            </TableCell>
            <TableCell>
              <Switch
                checked={flag.enabled}
                onCheckedChange={() => toggleFlag(flag.id)}
              />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

// hooks/useFlags.ts
export function useFlags(projectId: string) {
  const { data, mutate } = useSWR(
    \`/api/projects/\${projectId}/flags\`,
    fetcher
  )
  
  const toggleFlag = async (flagId: string) => {
    await fetch(\`/api/flags/\${flagId}/toggle\`, {
      method: 'PATCH'
    })
    mutate()
  }
  
  return { flags: data, toggleFlag }
}`}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Globe className="h-5 w-5 text-purple-500" />
                Analytics APIs
              </CardTitle>
              <CardDescription>Analytics and reporting endpoints</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/analytics/dashboard</code>
                  <span className="text-muted-foreground text-sm ml-auto">Dashboard stats</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/analytics/experiments/:id</code>
                  <span className="text-muted-foreground text-sm ml-auto">Experiment analytics</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/analytics/conversions</code>
                  <span className="text-muted-foreground text-sm ml-auto">Conversion data</span>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">API Route: Dashboard Stats</h4>
                <CodeBlock
                  id="analytics-api"
                  language="typescript"
                  code={`// app/api/analytics/dashboard/route.ts
export async function GET(req: Request) {
  const user = await authMiddleware(req)
  await connectDB()
  
  const { searchParams } = new URL(req.url)
  const range = searchParams.get('range') || '7d'
  
  const startDate = getStartDate(range)
  
  // Aggregate stats using MongoDB pipeline
  const stats = await Event.aggregate([
    {
      $match: {
        workspaceId: user.workspaceId,
        timestamp: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: null,
        totalVisitors: { $addToSet: '$userId' },
        totalEvents: { $sum: 1 },
        conversions: {
          $sum: { $cond: [{ $eq: ['$type', 'conversion'] }, 1, 0] }
        }
      }
    },
    {
      $project: {
        visitors: { $size: '$totalVisitors' },
        events: '$totalEvents',
        conversions: 1,
        conversionRate: {
          $multiply: [
            { $divide: ['$conversions', { $size: '$totalVisitors' }] },
            100
          ]
        }
      }
    }
  ])
  
  return NextResponse.json(stats[0])
}`}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="team" className="space-y-4">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5 text-purple-500" />
                Team Management APIs
              </CardTitle>
              <CardDescription>Team and user management endpoints</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/team/members</code>
                  <span className="text-muted-foreground text-sm ml-auto">List team members</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/team/invite</code>
                  <span className="text-muted-foreground text-sm ml-auto">Invite member</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-yellow-600">PATCH</Badge>
                  <code className="text-sm">/api/team/members/:id/role</code>
                  <span className="text-muted-foreground text-sm ml-auto">Update role</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-red-600">DELETE</Badge>
                  <code className="text-sm">/api/team/members/:id</code>
                  <span className="text-muted-foreground text-sm ml-auto">Remove member</span>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">Frontend Screen: Team Page</h4>
                <CodeBlock
                  id="team-frontend"
                  language="typescript"
                  code={`// hooks/useTeam.ts
export function useTeam() {
  const { data, mutate } = useSWR('/api/team/members', fetcher)
  
  const inviteMember = async (email: string, role: string) => {
    await fetch('/api/team/invite', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, role })
    })
    mutate()
  }
  
  const updateRole = async (memberId: string, role: string) => {
    await fetch(\`/api/team/members/\${memberId}/role\`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ role })
    })
    mutate()
  }
  
  const removeMember = async (memberId: string) => {
    await fetch(\`/api/team/members/\${memberId}\`, {
      method: 'DELETE'
    })
    mutate()
  }
  
  return { members: data, inviteMember, updateRole, removeMember }
}`}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sdk" className="space-y-4">
          <Card className="bg-zinc-900/50 border-zinc-800">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileJson className="h-5 w-5 text-purple-500" />
                Public SDK APIs
              </CardTitle>
              <CardDescription>Client SDK endpoints (no auth required)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-blue-600">GET</Badge>
                  <code className="text-sm">/api/sdk/config/:projectId</code>
                  <span className="text-muted-foreground text-sm ml-auto">Get SDK config</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/sdk/assign</code>
                  <span className="text-muted-foreground text-sm ml-auto">Assign variant</span>
                </div>
                <div className="flex items-center gap-3 p-3 bg-zinc-800/50 rounded-lg">
                  <Badge className="bg-green-600">POST</Badge>
                  <code className="text-sm">/api/sdk/track</code>
                  <span className="text-muted-foreground text-sm ml-auto">Track event</span>
                </div>
              </div>

              <div className="pt-4">
                <h4 className="font-semibold mb-3">Variant Assignment Algorithm</h4>
                <CodeBlock
                  id="sdk-assign"
                  language="typescript"
                  code={`// app/api/sdk/assign/route.ts
import { createHash } from 'crypto'

function assignVariant(userId: string, experiment: Experiment) {
  // Deterministic hash for consistent assignment
  const hash = createHash('md5')
    .update(\`\${userId}:\${experiment.key}\`)
    .digest('hex')
  
  // Convert first 8 chars to number (0-100)
  const bucket = parseInt(hash.substring(0, 8), 16) % 100
  
  // Check if user is in traffic allocation
  if (bucket >= experiment.trafficAllocation) {
    return null // User not in experiment
  }
  
  // Assign variant based on weights
  let cumulative = 0
  for (const variant of experiment.variants) {
    cumulative += variant.weight
    if (bucket < cumulative) {
      return variant
    }
  }
  
  return experiment.variants[0] // Fallback
}

export async function POST(req: Request) {
  const { projectId, userId, experimentKey } = await req.json()
  
  const experiment = await Experiment.findOne({
    projectId,
    key: experimentKey,
    status: 'running'
  })
  
  if (!experiment) {
    return NextResponse.json({ variant: null })
  }
  
  const variant = assignVariant(userId, experiment)
  
  // Record assignment
  await Event.create({
    type: 'assignment',
    projectId,
    experimentId: experiment._id,
    userId,
    variantId: variant?.id,
    timestamp: new Date()
  })
  
  return NextResponse.json({ variant })
}`}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* MongoDB Collections */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Database className="h-5 w-5 text-purple-500" />
            MongoDB Collections Summary
          </CardTitle>
          <CardDescription>All database collections with field counts and indexes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "users", fields: 12, indexes: 2, desc: "User accounts" },
              { name: "workspaces", fields: 8, indexes: 1, desc: "Team workspaces" },
              { name: "projects", fields: 10, indexes: 2, desc: "A/B test projects" },
              { name: "experiments", fields: 15, indexes: 3, desc: "A/B experiments" },
              { name: "featureFlags", fields: 12, indexes: 2, desc: "Feature toggles" },
              { name: "events", fields: 10, indexes: 4, desc: "Tracking events" },
              { name: "apiKeys", fields: 9, indexes: 2, desc: "SDK API keys" },
              { name: "auditLogs", fields: 11, indexes: 3, desc: "Activity logs" },
              { name: "segments", fields: 8, indexes: 2, desc: "User segments" },
            ].map((col) => (
              <div key={col.name} className="p-3 bg-zinc-800/50 rounded-lg border border-zinc-700">
                <div className="flex items-center justify-between mb-1">
                  <code className="text-purple-400">{col.name}</code>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">
                      {col.fields} fields
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {col.indexes} indexes
                    </Badge>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground">{col.desc}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Screen to API Mapping */}
      <Card className="bg-zinc-900/50 border-zinc-800">
        <CardHeader>
          <CardTitle>Screen to API Mapping</CardTitle>
          <CardDescription>Which APIs power each frontend screen</CardDescription>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[400px]">
            <div className="space-y-3">
              {[
                { screen: "/login", apis: ["POST /api/auth/login"] },
                { screen: "/signup", apis: ["POST /api/auth/register"] },
                {
                  screen: "/dashboard",
                  apis: ["GET /api/analytics/dashboard", "GET /api/projects", "GET /api/activity"],
                },
                { screen: "/dashboard/projects", apis: ["GET /api/projects", "POST /api/projects"] },
                {
                  screen: "/dashboard/projects/[id]",
                  apis: ["GET /api/projects/:id", "GET /api/projects/:id/experiments", "GET /api/projects/:id/flags"],
                },
                { screen: "/dashboard/projects/[id]/new-experiment", apis: ["POST /api/projects/:id/experiments"] },
                {
                  screen: "/dashboard/experiments/[id]",
                  apis: [
                    "GET /api/experiments/:id",
                    "GET /api/analytics/experiments/:id",
                    "PATCH /api/experiments/:id",
                  ],
                },
                {
                  screen: "/dashboard/analytics",
                  apis: ["GET /api/analytics/dashboard", "GET /api/analytics/conversions", "GET /api/analytics/events"],
                },
                { screen: "/dashboard/flags", apis: ["GET /api/flags", "PATCH /api/flags/:id/toggle"] },
                {
                  screen: "/dashboard/team",
                  apis: ["GET /api/team/members", "POST /api/team/invite", "PATCH /api/team/members/:id/role"],
                },
                { screen: "/dashboard/api-keys", apis: ["GET /api/keys", "POST /api/keys", "DELETE /api/keys/:id"] },
                { screen: "/dashboard/audit", apis: ["GET /api/audit-logs"] },
                {
                  screen: "/dashboard/settings",
                  apis: ["GET /api/settings", "PATCH /api/settings", "GET /api/billing"],
                },
              ].map((item) => (
                <div key={item.screen} className="flex items-start gap-4 p-3 bg-zinc-800/30 rounded-lg">
                  <div className="min-w-[250px]">
                    <code className="text-sm text-purple-400">{item.screen}</code>
                  </div>
                  <ArrowRight className="h-4 w-4 mt-1 text-muted-foreground flex-shrink-0" />
                  <div className="flex flex-wrap gap-2">
                    {item.apis.map((api) => (
                      <Badge key={api} variant="secondary" className="text-xs font-mono">
                        {api}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </CardContent>
      </Card>
    </div>
  )
}
