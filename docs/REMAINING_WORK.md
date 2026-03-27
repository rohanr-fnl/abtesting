# AuraSense A/B Testing Platform - Remaining Work

This document outlines all remaining work needed to complete the AuraSense A/B Testing Platform, including backend API implementation, database setup, and the SDK npm package.

---

## Table of Contents

1. [Project Status Overview](#project-status-overview)
2. [Backend API Implementation](#backend-api-implementation)
3. [Database Setup](#database-setup)
4. [Authentication System](#authentication-system)
5. [SDK NPM Package](#sdk-npm-package)
6. [Frontend Enhancements](#frontend-enhancements)
7. [Testing & Quality Assurance](#testing--quality-assurance)
8. [Deployment & Infrastructure](#deployment--infrastructure)
9. [Priority Order](#priority-order)

---

## Project Status Overview

### Completed (Frontend)

| Feature | Status | Notes |
|---------|--------|-------|
| Landing Page | ✅ Complete | Hero, features, pricing, SDK preview |
| Login/Signup Pages | ✅ Complete | UI only, needs backend auth |
| Forgot Password Page | ✅ Complete | UI only, needs email service |
| Dashboard Home | ✅ Complete | Stats, charts, activity feed (mock data) |
| Projects Management | ✅ Complete | List, detail, settings pages |
| Experiments Management | ✅ Complete | List, create, detail pages |
| Feature Flags | ✅ Complete | List, toggle UI |
| Analytics Page | ✅ Complete | Charts and metrics UI |
| Team Management | ✅ Complete | Member list, invite UI |
| API Keys Page | ✅ Complete | Key management UI |
| Audit Logs | ✅ Complete | Activity log viewer |
| Settings Page | ✅ Complete | Account settings UI |
| Documentation Site | ✅ Complete | Full SDK docs with examples |

### Pending (Backend & Infrastructure)

| Feature | Status | Priority |
|---------|--------|----------|
| Database Setup | ⏳ Pending | Critical |
| Authentication API | ⏳ Pending | Critical |
| Projects API | ⏳ Pending | High |
| Experiments API | ⏳ Pending | High |
| Feature Flags API | ⏳ Pending | High |
| Events/Analytics API | ⏳ Pending | High |
| SDK NPM Package | ⏳ Pending | High |
| Team Management API | ⏳ Pending | Medium |
| API Keys Management | ⏳ Pending | Medium |
| Webhook System | ⏳ Pending | Low |
| Email Notifications | ⏳ Pending | Low |

---

## Backend API Implementation

### Required API Route Handlers

Create these files in `/app/api/`:

#### Authentication Routes

```
app/api/
├── auth/
│   ├── register/route.ts       # POST - Create new user account
│   ├── login/route.ts          # POST - Authenticate user
│   ├── logout/route.ts         # POST - Invalidate session
│   ├── me/route.ts             # GET - Get current user
│   ├── forgot-password/route.ts # POST - Send reset email
│   └── reset-password/route.ts  # POST - Reset password with token
```

#### Core Resource Routes

```
app/api/
├── projects/
│   ├── route.ts                # GET (list), POST (create)
│   └── [id]/
│       ├── route.ts            # GET, PATCH, DELETE
│       └── stats/route.ts      # GET project statistics
│
├── experiments/
│   ├── route.ts                # GET all experiments
│   └── [id]/
│       ├── route.ts            # GET, PATCH, DELETE
│       ├── start/route.ts      # POST - Start experiment
│       ├── pause/route.ts      # POST - Pause experiment
│       ├── stop/route.ts       # POST - Stop experiment
│       └── results/route.ts    # GET experiment results
│
├── flags/
│   ├── route.ts                # GET, POST
│   └── [id]/
│       ├── route.ts            # GET, PATCH, DELETE
│       └── toggle/route.ts     # POST - Quick toggle
│
├── events/
│   ├── route.ts                # POST - Track event
│   └── batch/route.ts          # POST - Batch events
│
├── analytics/
│   ├── overview/route.ts       # GET dashboard stats
│   ├── experiments/route.ts    # GET experiment analytics
│   └── events/route.ts         # GET event analytics
│
├── team/
│   ├── route.ts                # GET, POST (invite)
│   ├── [memberId]/route.ts     # PATCH, DELETE
│   └── invitations/route.ts    # GET pending invites
│
├── api-keys/
│   ├── route.ts                # GET, POST
│   └── [id]/
│       ├── route.ts            # DELETE, PATCH
│       └── revoke/route.ts     # POST - Revoke key
│
├── audit/
│   └── route.ts                # GET audit logs
│
├── dashboard/
│   ├── stats/route.ts          # GET overview statistics
│   ├── recent-experiments/route.ts
│   ├── activity/route.ts
│   └── conversion-trend/route.ts
│
└── sdk/
    ├── config/route.ts         # GET SDK configuration
    ├── evaluate/route.ts       # POST - Evaluate flags/experiments
    └── track/route.ts          # POST - Track events from SDK
```

### Implementation Priority

1. **Phase 1 - Core Infrastructure**
   - Database connection (`/lib/mongodb.ts`)
   - Auth middleware (`/lib/auth-middleware.ts`)
   - Authentication routes

2. **Phase 2 - Core Features**
   - Projects CRUD
   - Experiments CRUD
   - Feature Flags CRUD

3. **Phase 3 - Analytics & Events**
   - Event tracking
   - Analytics aggregation
   - Dashboard stats

4. **Phase 4 - Team & Management**
   - Team management
   - API key management
   - Audit logging

---

## Database Setup

### Required Collections

```typescript
// MongoDB Collections to Create

1. users
2. workspaces
3. projects
4. experiments
5. feature_flags (or featureFlags)
6. events
7. api_keys (or apiKeys)
8. audit_logs (or auditLogs)
9. segments
10. webhooks
11. invitations
```

### Database Models to Create

Create these files in `/models/`:

```
models/
├── User.ts
├── Workspace.ts
├── Project.ts
├── Experiment.ts
├── FeatureFlag.ts
├── Event.ts
├── ApiKey.ts
├── AuditLog.ts
├── Segment.ts
├── Webhook.ts
└── Invitation.ts
```

### Example Model - User

```typescript
// models/User.ts
import mongoose from 'mongoose'

const UserSchema = new mongoose.Schema({
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { 
    type: String, 
    required: true,
    select: false // Don't include by default in queries
  },
  name: { type: String, required: true },
  avatar: String,
  role: { 
    type: String, 
    enum: ['owner', 'admin', 'member', 'viewer'],
    default: 'member'
  },
  workspaceId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Workspace',
    required: true
  },
  emailVerified: { type: Boolean, default: false },
  lastLoginAt: Date,
  settings: {
    notifications: { type: Boolean, default: true },
    theme: { type: String, default: 'system' }
  }
}, { 
  timestamps: true 
})

// Indexes
UserSchema.index({ email: 1 }, { unique: true })
UserSchema.index({ workspaceId: 1 })

export const User = mongoose.models.User || mongoose.model('User', UserSchema)
```

### Database Connection Utility

```typescript
// lib/mongodb.ts
import mongoose from 'mongoose'

const MONGODB_URI = process.env.MONGODB_URI!

if (!MONGODB_URI) {
  throw new Error('Please define MONGODB_URI environment variable')
}

let cached = global.mongoose

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null }
}

export async function connectDB() {
  if (cached.conn) {
    return cached.conn
  }

  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI, {
      bufferCommands: false,
    })
  }
  
  cached.conn = await cached.promise
  return cached.conn
}
```

---

## Authentication System

### Required Packages

```bash
npm install bcryptjs jsonwebtoken
npm install -D @types/bcryptjs @types/jsonwebtoken
```

### Auth Middleware

```typescript
// lib/auth-middleware.ts
import { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'
import { connectDB } from './mongodb'
import { User } from '@/models/User'

export async function authenticate(req: NextRequest) {
  const token = req.headers.get('authorization')?.replace('Bearer ', '')
  
  if (!token) {
    return null
  }
  
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string }
    await connectDB()
    const user = await User.findById(decoded.userId).lean()
    return user
  } catch {
    return null
  }
}

export function requireAuth(handler: Function) {
  return async (req: NextRequest, context: any) => {
    const user = await authenticate(req)
    if (!user) {
      return Response.json({ error: 'Unauthorized' }, { status: 401 })
    }
    return handler(req, context, user)
  }
}
```

### Frontend Auth Context

```typescript
// contexts/auth-context.tsx
'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter } from 'next/navigation'

interface User {
  id: string
  email: string
  name: string
  avatar?: string
  role: string
}

interface AuthContextType {
  user: User | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<void>
  signup: (email: string, password: string, name: string) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    checkAuth()
  }, [])

  async function checkAuth() {
    try {
      const res = await fetch('/api/auth/me')
      if (res.ok) {
        const data = await res.json()
        setUser(data.user)
      }
    } finally {
      setIsLoading(false)
    }
  }

  async function login(email: string, password: string) {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    })
    
    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.message || 'Login failed')
    }
    
    const data = await res.json()
    setUser(data.user)
    router.push('/dashboard')
  }

  async function signup(email: string, password: string, name: string) {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, name })
    })
    
    if (!res.ok) {
      const error = await res.json()
      throw new Error(error.message || 'Signup failed')
    }
    
    const data = await res.json()
    setUser(data.user)
    router.push('/dashboard')
  }

  async function logout() {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
    router.push('/login')
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
```

---

## SDK NPM Package

### Package Structure

Create a separate package for the SDK:

```
aurasense-sdk/
├── package.json
├── tsconfig.json
├── README.md
├── src/
│   ├── index.ts              # Main exports
│   ├── client.ts             # AuraSense client class
│   ├── types.ts              # TypeScript types
│   ├── cache.ts              # Local caching
│   ├── utils.ts              # Helper utilities
│   └── frameworks/
│       ├── react.tsx         # React hooks & provider
│       ├── next.ts           # Next.js middleware helpers
│       └── node.ts           # Node.js server client
├── dist/                     # Compiled output
└── tests/
    └── client.test.ts
```

### SDK package.json

```json
{
  "name": "@aurasense/sdk",
  "version": "1.0.0",
  "description": "Official SDK for AuraSense A/B Testing Platform",
  "main": "./dist/index.js",
  "module": "./dist/index.mjs",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.mjs",
      "require": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./react": {
      "import": "./dist/react.mjs",
      "require": "./dist/react.js",
      "types": "./dist/react.d.ts"
    },
    "./next": {
      "import": "./dist/next.mjs",
      "require": "./dist/next.js",
      "types": "./dist/next.d.ts"
    },
    "./edge": {
      "import": "./dist/edge.mjs",
      "require": "./dist/edge.js",
      "types": "./dist/edge.d.ts"
    }
  },
  "scripts": {
    "build": "tsup src/index.ts src/react.tsx src/next.ts src/edge.ts --format cjs,esm --dts",
    "test": "vitest",
    "prepublishOnly": "npm run build"
  },
  "peerDependencies": {
    "react": ">=18.0.0"
  },
  "peerDependenciesMeta": {
    "react": {
      "optional": true
    }
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "react": "^19.0.0",
    "tsup": "^8.0.0",
    "typescript": "^5.0.0",
    "vitest": "^1.0.0"
  },
  "keywords": [
    "ab-testing",
    "feature-flags",
    "experimentation",
    "aurasense"
  ],
  "repository": {
    "type": "git",
    "url": "https://github.com/your-org/aurasense-sdk"
  },
  "license": "MIT"
}
```

### SDK Core Implementation

```typescript
// src/client.ts
export interface AuraSenseConfig {
  apiKey: string
  baseUrl?: string
  enableCache?: boolean
  cacheTTL?: number
  debug?: boolean
}

export interface User {
  id: string
  attributes?: Record<string, any>
}

export interface EvaluationResult {
  variant: string
  value: any
  experiment?: {
    id: string
    name: string
  }
}

export class AuraSense {
  private config: AuraSenseConfig
  private cache: Map<string, { value: any; expiry: number }> = new Map()
  private user: User | null = null

  constructor(config: AuraSenseConfig) {
    this.config = {
      baseUrl: 'https://api.aurasense.io',
      enableCache: true,
      cacheTTL: 300000, // 5 minutes
      debug: false,
      ...config
    }
  }

  setUser(user: User) {
    this.user = user
    this.cache.clear() // Clear cache when user changes
  }

  async getVariant(experimentKey: string): Promise<EvaluationResult> {
    if (!this.user) {
      throw new Error('User must be set before evaluating experiments')
    }

    const cacheKey = `exp:${experimentKey}:${this.user.id}`
    
    // Check cache
    if (this.config.enableCache) {
      const cached = this.cache.get(cacheKey)
      if (cached && cached.expiry > Date.now()) {
        return cached.value
      }
    }

    // Fetch from API
    const response = await fetch(`${this.config.baseUrl}/sdk/evaluate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.config.apiKey
      },
      body: JSON.stringify({
        type: 'experiment',
        key: experimentKey,
        user: this.user
      })
    })

    if (!response.ok) {
      throw new Error(`Failed to evaluate experiment: ${response.statusText}`)
    }

    const result = await response.json()

    // Cache result
    if (this.config.enableCache) {
      this.cache.set(cacheKey, {
        value: result,
        expiry: Date.now() + this.config.cacheTTL!
      })
    }

    return result
  }

  async isFeatureEnabled(flagKey: string): Promise<boolean> {
    const cacheKey = `flag:${flagKey}:${this.user?.id || 'anonymous'}`
    
    if (this.config.enableCache) {
      const cached = this.cache.get(cacheKey)
      if (cached && cached.expiry > Date.now()) {
        return cached.value
      }
    }

    const response = await fetch(`${this.config.baseUrl}/sdk/evaluate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.config.apiKey
      },
      body: JSON.stringify({
        type: 'flag',
        key: flagKey,
        user: this.user
      })
    })

    if (!response.ok) {
      return false // Fail closed
    }

    const { enabled } = await response.json()

    if (this.config.enableCache) {
      this.cache.set(cacheKey, {
        value: enabled,
        expiry: Date.now() + this.config.cacheTTL!
      })
    }

    return enabled
  }

  async track(eventName: string, properties?: Record<string, any>) {
    if (!this.user) {
      console.warn('User not set, event will be tracked anonymously')
    }

    await fetch(`${this.config.baseUrl}/sdk/track`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-API-Key': this.config.apiKey
      },
      body: JSON.stringify({
        event: eventName,
        userId: this.user?.id,
        properties,
        timestamp: new Date().toISOString()
      })
    })
  }
}

export function createClient(config: AuraSenseConfig) {
  return new AuraSense(config)
}
```

### React Integration

```typescript
// src/react.tsx
'use client'
import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { AuraSense, AuraSenseConfig, User, EvaluationResult } from './client'

interface AuraSenseContextValue {
  client: AuraSense | null
  isReady: boolean
  setUser: (user: User) => void
}

const AuraSenseContext = createContext<AuraSenseContextValue | null>(null)

export function AuraSenseProvider({
  children,
  config,
  user
}: {
  children: ReactNode
  config: AuraSenseConfig
  user?: User
}) {
  const [client] = useState(() => new AuraSense(config))
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    if (user) {
      client.setUser(user)
    }
    setIsReady(true)
  }, [client, user])

  const setUser = (newUser: User) => {
    client.setUser(newUser)
  }

  return (
    <AuraSenseContext.Provider value={{ client, isReady, setUser }}>
      {children}
    </AuraSenseContext.Provider>
  )
}

export function useAuraSense() {
  const context = useContext(AuraSenseContext)
  if (!context) {
    throw new Error('useAuraSense must be used within AuraSenseProvider')
  }
  return context
}

export function useExperiment(experimentKey: string) {
  const { client, isReady } = useAuraSense()
  const [result, setResult] = useState<EvaluationResult | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!isReady || !client) return

    client.getVariant(experimentKey)
      .then(setResult)
      .catch(console.error)
      .finally(() => setIsLoading(false))
  }, [client, isReady, experimentKey])

  return { variant: result?.variant, value: result?.value, isLoading }
}

export function useFeatureFlag(flagKey: string, defaultValue = false) {
  const { client, isReady } = useAuraSense()
  const [enabled, setEnabled] = useState(defaultValue)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (!isReady || !client) return

    client.isFeatureEnabled(flagKey)
      .then(setEnabled)
      .catch(() => setEnabled(defaultValue))
      .finally(() => setIsLoading(false))
  }, [client, isReady, flagKey, defaultValue])

  return { enabled, isLoading }
}

export function useTrack() {
  const { client } = useAuraSense()
  
  return (eventName: string, properties?: Record<string, any>) => {
    if (client) {
      client.track(eventName, properties)
    }
  }
}
```

---

## Frontend Enhancements

### Remaining Frontend Tasks

| Task | Priority | Description |
|------|----------|-------------|
| Connect forms to API | High | Wire up login, signup, create project forms |
| Add loading states | Medium | Replace mock data with SWR fetching |
| Error boundaries | Medium | Add error handling components |
| Toast notifications | Medium | Add success/error toasts for actions |
| Real-time updates | Low | WebSocket for live experiment stats |
| Keyboard shortcuts | Low | Add shortcuts for power users |

### Required SWR Hooks

```typescript
// hooks/use-projects.ts
// hooks/use-experiments.ts
// hooks/use-feature-flags.ts
// hooks/use-team.ts
// hooks/use-api-keys.ts
// hooks/use-audit-logs.ts
// hooks/use-dashboard-stats.ts
```

---

## Testing & Quality Assurance

### Required Testing Setup

```bash
# Install testing dependencies
npm install -D vitest @testing-library/react @testing-library/jest-dom
npm install -D @playwright/test  # For E2E tests
```

### Test Coverage Needed

| Area | Type | Priority |
|------|------|----------|
| API Routes | Unit | High |
| Auth Flow | Integration | High |
| Experiment Evaluation | Unit | High |
| SDK Client | Unit | High |
| Dashboard Components | Component | Medium |
| E2E User Flows | E2E | Medium |

---

## Deployment & Infrastructure

### Environment Variables for Production

```env
# Production .env
NODE_ENV=production
MONGODB_URI=<production-mongodb-uri>
JWT_SECRET=<strong-secret>
NEXTAUTH_SECRET=<strong-secret>
NEXTAUTH_URL=https://app.aurasense.io

# Email (Resend or SendGrid)
RESEND_API_KEY=<api-key>

# Analytics
NEXT_PUBLIC_ANALYTICS_ID=<analytics-id>

# Rate Limiting (Upstash Redis)
UPSTASH_REDIS_REST_URL=<url>
UPSTASH_REDIS_REST_TOKEN=<token>
```

### Deployment Checklist

- [ ] Set up MongoDB Atlas production cluster
- [ ] Configure Vercel environment variables
- [ ] Set up custom domain
- [ ] Configure SSL certificates
- [ ] Set up monitoring (Vercel Analytics, Sentry)
- [ ] Configure rate limiting
- [ ] Set up database backups
- [ ] Create staging environment

---

## Priority Order

### Week 1 - Foundation
1. Database setup (MongoDB connection, models)
2. Authentication API (register, login, logout)
3. Auth middleware
4. Connect login/signup forms

### Week 2 - Core Features
1. Projects API (CRUD)
2. Experiments API (CRUD + status changes)
3. Feature Flags API
4. Connect dashboard to real data

### Week 3 - Analytics & Events
1. Events tracking API
2. Analytics aggregation
3. Dashboard statistics
4. Real-time experiment results

### Week 4 - SDK & Polish
1. SDK npm package
2. Team management API
3. API keys management
4. Audit logging

### Week 5 - Testing & Launch
1. Unit tests for API routes
2. Integration tests
3. E2E tests
4. Documentation review
5. Production deployment

---

## Resources

- [API Implementation Guide](./API_IMPLEMENTATION_GUIDE.md) - Detailed API specifications
- [Local Setup Guide](./LOCAL_SETUP_GUIDE.md) - Development environment setup
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)
- [MongoDB with Next.js](https://www.mongodb.com/developer/languages/javascript/nextjs-with-mongodb/)
- [Vercel Deployment](https://vercel.com/docs/deployments/overview)
