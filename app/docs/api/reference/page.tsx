"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Database,
  FileJson,
  Server,
  Key,
  Users,
  FlaskConical,
  Flag,
  BarChart3,
  Activity,
  FolderKanban,
} from "lucide-react"

const endpoints = [
  {
    category: "Projects",
    icon: FolderKanban,
    routes: [
      { method: "GET", path: "/api/v1/projects", description: "List all projects" },
      { method: "POST", path: "/api/v1/projects", description: "Create a new project" },
      { method: "GET", path: "/api/v1/projects/:id", description: "Get project by ID" },
      { method: "PUT", path: "/api/v1/projects/:id", description: "Update project" },
      { method: "DELETE", path: "/api/v1/projects/:id", description: "Delete project" },
    ],
  },
  {
    category: "Experiments",
    icon: FlaskConical,
    routes: [
      { method: "GET", path: "/api/v1/projects/:projectId/experiments", description: "List experiments in project" },
      { method: "POST", path: "/api/v1/projects/:projectId/experiments", description: "Create experiment" },
      { method: "GET", path: "/api/v1/experiments/:id", description: "Get experiment by ID" },
      { method: "PUT", path: "/api/v1/experiments/:id", description: "Update experiment" },
      { method: "DELETE", path: "/api/v1/experiments/:id", description: "Delete experiment" },
      { method: "POST", path: "/api/v1/experiments/:id/start", description: "Start experiment" },
      { method: "POST", path: "/api/v1/experiments/:id/pause", description: "Pause experiment" },
      { method: "POST", path: "/api/v1/experiments/:id/stop", description: "Stop experiment" },
      { method: "GET", path: "/api/v1/experiments/:id/results", description: "Get experiment results" },
    ],
  },
  {
    category: "Feature Flags",
    icon: Flag,
    routes: [
      { method: "GET", path: "/api/v1/projects/:projectId/flags", description: "List flags in project" },
      { method: "POST", path: "/api/v1/projects/:projectId/flags", description: "Create feature flag" },
      { method: "GET", path: "/api/v1/flags/:id", description: "Get flag by ID" },
      { method: "PUT", path: "/api/v1/flags/:id", description: "Update flag" },
      { method: "DELETE", path: "/api/v1/flags/:id", description: "Delete flag" },
      { method: "POST", path: "/api/v1/flags/:id/toggle", description: "Toggle flag on/off" },
    ],
  },
  {
    category: "Events & Tracking",
    icon: BarChart3,
    routes: [
      { method: "POST", path: "/api/v1/events", description: "Track single event" },
      { method: "POST", path: "/api/v1/events/batch", description: "Track batch events" },
      { method: "GET", path: "/api/v1/experiments/:id/events", description: "Get experiment events" },
    ],
  },
  {
    category: "Users",
    icon: Users,
    routes: [
      { method: "GET", path: "/api/v1/users", description: "List team members" },
      { method: "POST", path: "/api/v1/users/invite", description: "Invite team member" },
      { method: "PUT", path: "/api/v1/users/:id", description: "Update user" },
      { method: "DELETE", path: "/api/v1/users/:id", description: "Remove user" },
    ],
  },
  {
    category: "API Keys",
    icon: Key,
    routes: [
      { method: "GET", path: "/api/v1/api-keys", description: "List API keys" },
      { method: "POST", path: "/api/v1/api-keys", description: "Create API key" },
      { method: "DELETE", path: "/api/v1/api-keys/:id", description: "Revoke API key" },
    ],
  },
  {
    category: "Audit Logs",
    icon: Activity,
    routes: [
      { method: "GET", path: "/api/v1/audit-logs", description: "List audit logs" },
      { method: "GET", path: "/api/v1/audit-logs/:id", description: "Get audit log detail" },
    ],
  },
]

const dataTypes = {
  Project: {
    description: "Represents a project container for experiments and feature flags",
    fields: [
      { name: "id", type: "string", required: true, description: "Unique identifier (prefixed with 'proj_')" },
      { name: "name", type: "string", required: true, description: "Display name of the project" },
      { name: "slug", type: "string", required: true, description: "URL-friendly identifier" },
      { name: "description", type: "string | null", required: false, description: "Project description" },
      { name: "color", type: "string", required: true, description: "Hex color for UI display" },
      { name: "environment", type: "enum", required: true, description: "'production' | 'staging' | 'development'" },
      { name: "experimentsCount", type: "number", required: false, description: "Computed count of experiments" },
      { name: "flagsCount", type: "number", required: false, description: "Computed count of feature flags" },
      { name: "totalVisitors", type: "number", required: false, description: "Total tracked visitors" },
      { name: "teamMembers", type: "string[]", required: true, description: "Array of user IDs with access" },
      { name: "createdAt", type: "datetime", required: true, description: "ISO 8601 timestamp" },
      { name: "updatedAt", type: "datetime", required: true, description: "ISO 8601 timestamp" },
    ],
  },
  Experiment: {
    description: "A/B test or multivariate experiment configuration",
    fields: [
      { name: "id", type: "string", required: true, description: "Unique identifier (prefixed with 'exp_')" },
      { name: "projectId", type: "string", required: true, description: "Parent project ID" },
      { name: "name", type: "string", required: true, description: "Experiment display name" },
      { name: "description", type: "string | null", required: false, description: "Experiment description" },
      { name: "status", type: "enum", required: true, description: "'draft' | 'running' | 'paused' | 'completed'" },
      { name: "type", type: "enum", required: true, description: "'a/b' | 'multivariate' | 'split-url'" },
      { name: "traffic", type: "number", required: true, description: "Percentage of traffic (0-100)" },
      { name: "variants", type: "Variant[]", required: true, description: "Array of experiment variants" },
      { name: "metrics", type: "ExperimentMetrics", required: true, description: "Metrics and results object" },
      {
        name: "targeting",
        type: "TargetingRules | null",
        required: false,
        description: "User targeting configuration",
      },
      { name: "startDate", type: "datetime | null", required: false, description: "When experiment started" },
      { name: "endDate", type: "datetime | null", required: false, description: "When experiment ended" },
      { name: "createdAt", type: "datetime", required: true, description: "ISO 8601 timestamp" },
      { name: "updatedAt", type: "datetime", required: true, description: "ISO 8601 timestamp" },
    ],
  },
  Variant: {
    description: "Individual variant within an experiment",
    fields: [
      { name: "id", type: "string", required: true, description: "Unique variant identifier" },
      { name: "name", type: "string", required: true, description: "Variant display name" },
      { name: "traffic", type: "number", required: true, description: "Traffic allocation percentage" },
      { name: "conversions", type: "number", required: false, description: "Total conversions tracked" },
      { name: "visitors", type: "number", required: false, description: "Total visitors assigned" },
      { name: "payload", type: "object | null", required: false, description: "Custom JSON payload for SDK" },
    ],
  },
  ExperimentMetrics: {
    description: "Aggregated metrics for an experiment",
    fields: [
      { name: "primaryGoal", type: "string", required: true, description: "Primary conversion goal identifier" },
      { name: "conversionRate", type: "number", required: false, description: "Overall conversion rate %" },
      { name: "improvement", type: "number", required: false, description: "% improvement over control" },
      { name: "confidence", type: "number", required: false, description: "Statistical confidence %" },
    ],
  },
  FeatureFlag: {
    description: "Feature flag for controlled rollouts",
    fields: [
      { name: "id", type: "string", required: true, description: "Unique identifier (prefixed with 'flag_')" },
      { name: "projectId", type: "string", required: true, description: "Parent project ID" },
      { name: "key", type: "string", required: true, description: "Unique flag key for SDK" },
      { name: "name", type: "string", required: true, description: "Display name" },
      { name: "description", type: "string | null", required: false, description: "Flag description" },
      { name: "enabled", type: "boolean", required: true, description: "Global enabled state" },
      { name: "type", type: "enum", required: true, description: "'boolean' | 'string' | 'number' | 'json'" },
      { name: "environments", type: "string[]", required: true, description: "Active environments array" },
      { name: "targeting", type: "FlagTargeting", required: true, description: "Targeting configuration" },
      { name: "createdAt", type: "datetime", required: true, description: "ISO 8601 timestamp" },
      { name: "updatedAt", type: "datetime", required: true, description: "ISO 8601 timestamp" },
    ],
  },
  FlagTargeting: {
    description: "Targeting rules for feature flags",
    fields: [
      { name: "percentage", type: "number", required: true, description: "Rollout percentage (0-100)" },
      { name: "userIds", type: "string[] | null", required: false, description: "Specific user IDs to include" },
      { name: "attributes", type: "object | null", required: false, description: "Attribute-based rules" },
    ],
  },
  User: {
    description: "Team member account",
    fields: [
      { name: "id", type: "string", required: true, description: "Unique identifier (prefixed with 'user_')" },
      { name: "email", type: "string", required: true, description: "Email address (unique)" },
      { name: "name", type: "string", required: true, description: "Display name" },
      { name: "role", type: "enum", required: true, description: "'owner' | 'admin' | 'developer' | 'viewer'" },
      { name: "avatar", type: "string | null", required: false, description: "Avatar URL" },
      { name: "status", type: "enum", required: true, description: "'active' | 'pending' | 'disabled'" },
      { name: "joinedAt", type: "datetime", required: true, description: "ISO 8601 timestamp" },
      { name: "lastActive", type: "datetime | null", required: false, description: "Last activity timestamp" },
    ],
  },
  ApiKey: {
    description: "API key for SDK authentication",
    fields: [
      { name: "id", type: "string", required: true, description: "Unique identifier (prefixed with 'key_')" },
      { name: "projectId", type: "string", required: true, description: "Associated project ID" },
      { name: "name", type: "string", required: true, description: "Key display name" },
      { name: "key", type: "string", required: true, description: "API key value (hashed in DB)" },
      { name: "environment", type: "enum", required: true, description: "'production' | 'staging' | 'development'" },
      { name: "requests", type: "number", required: false, description: "Total API requests made" },
      { name: "lastUsed", type: "datetime | null", required: false, description: "Last usage timestamp" },
      { name: "createdAt", type: "datetime", required: true, description: "ISO 8601 timestamp" },
    ],
  },
  Event: {
    description: "Tracked analytics event",
    fields: [
      { name: "id", type: "string", required: true, description: "Unique event ID" },
      { name: "projectId", type: "string", required: true, description: "Associated project ID" },
      { name: "experimentId", type: "string | null", required: false, description: "Associated experiment ID" },
      { name: "variantId", type: "string | null", required: false, description: "Assigned variant ID" },
      { name: "userId", type: "string", required: true, description: "Client user identifier" },
      { name: "eventName", type: "string", required: true, description: "Event name/type" },
      { name: "properties", type: "object | null", required: false, description: "Custom event properties" },
      { name: "revenue", type: "number | null", required: false, description: "Revenue value if applicable" },
      { name: "timestamp", type: "datetime", required: true, description: "Event timestamp" },
      { name: "metadata", type: "EventMetadata", required: false, description: "Device/browser info" },
    ],
  },
  EventMetadata: {
    description: "Client metadata for events",
    fields: [
      { name: "userAgent", type: "string | null", required: false, description: "Browser user agent" },
      { name: "ipAddress", type: "string | null", required: false, description: "Client IP (anonymized)" },
      { name: "country", type: "string | null", required: false, description: "Geo-located country" },
      { name: "device", type: "enum | null", required: false, description: "'desktop' | 'mobile' | 'tablet'" },
      { name: "browser", type: "string | null", required: false, description: "Browser name" },
      { name: "os", type: "string | null", required: false, description: "Operating system" },
    ],
  },
  AuditLog: {
    description: "Audit trail entry",
    fields: [
      { name: "id", type: "string", required: true, description: "Unique log ID" },
      { name: "action", type: "string", required: true, description: "Action identifier (e.g., 'experiment.created')" },
      { name: "description", type: "string", required: true, description: "Human-readable description" },
      { name: "user", type: "AuditUser", required: true, description: "User who performed action" },
      { name: "project", type: "AuditProject | null", required: false, description: "Associated project" },
      { name: "resource", type: "AuditResource", required: true, description: "Affected resource" },
      { name: "ipAddress", type: "string | null", required: false, description: "Client IP address" },
      { name: "userAgent", type: "string | null", required: false, description: "Browser user agent" },
      { name: "timestamp", type: "datetime", required: true, description: "ISO 8601 timestamp" },
    ],
  },
}

const methodColors: Record<string, string> = {
  GET: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  POST: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  PUT: "bg-amber-500/10 text-amber-400 border-amber-500/20",
  DELETE: "bg-red-500/10 text-red-400 border-red-500/20",
}

const noSqlCollections = [
  {
    name: "users",
    description: "Team member accounts and authentication",
    document: `{
  "_id": ObjectId,
  "userId": "user_abc123",          // String, unique
  "email": "john@example.com",      // String, unique, required
  "name": "John Doe",               // String, required
  "passwordHash": "bcrypt...",      // String, required
  "role": "admin",                  // Enum: "owner" | "admin" | "developer" | "viewer"
  "avatar": "https://...",          // String | null
  "status": "active",               // Enum: "active" | "pending" | "disabled"
  "workspaces": [                   // Array<ObjectId> - references
    ObjectId("workspace_1"),
    ObjectId("workspace_2")
  ],
  "preferences": {                  // Object - embedded document
    "theme": "dark",
    "notifications": {
      "email": true,
      "slack": false
    },
    "timezone": "America/New_York"
  },
  "joinedAt": ISODate("2024-01-15"),
  "lastActive": ISODate("2024-12-20"),
  "createdAt": ISODate("2024-01-15"),
  "updatedAt": ISODate("2024-12-20")
}`,
  },
  {
    name: "workspaces",
    description: "Organization/team workspace container",
    document: `{
  "_id": ObjectId,
  "workspaceId": "ws_abc123",       // String, unique
  "name": "Acme Inc",               // String, required
  "slug": "acme-inc",               // String, unique, required
  "plan": "pro",                    // Enum: "free" | "pro" | "enterprise"
  "members": [                      // Array - embedded subdocuments
    {
      "userId": ObjectId("user_1"),
      "role": "owner",
      "joinedAt": ISODate("2024-01-15")
    },
    {
      "userId": ObjectId("user_2"),
      "role": "admin",
      "joinedAt": ISODate("2024-02-10")
    }
  ],
  "settings": {                     // Object - embedded document
    "defaultEnvironment": "production",
    "confidenceThreshold": 95,
    "autoStopExperiments": true,
    "slackWebhook": "https://hooks.slack.com/..."
  },
  "billing": {                      // Object - embedded document
    "customerId": "cus_stripe123",
    "subscriptionId": "sub_stripe456",
    "currentPeriodEnd": ISODate("2025-01-15")
  },
  "createdAt": ISODate("2024-01-15"),
  "updatedAt": ISODate("2024-12-20")
}`,
  },
  {
    name: "projects",
    description: "Project container for experiments and feature flags",
    document: `{
  "_id": ObjectId,
  "projectId": "proj_abc123",       // String, unique
  "workspaceId": ObjectId("ws_1"),  // ObjectId, reference to workspaces
  "name": "E-Commerce Website",     // String, required
  "slug": "e-commerce",             // String, required (unique within workspace)
  "description": "Main e-commerce platform",  // String | null
  "color": "#8b5cf6",               // String (hex color)
  "environment": "production",      // Enum: "production" | "staging" | "development"
  "members": [                      // Array<ObjectId> - references to users
    ObjectId("user_1"),
    ObjectId("user_2")
  ],
  "stats": {                        // Object - computed/cached stats
    "experimentsCount": 12,
    "flagsCount": 8,
    "totalVisitors": 45230,
    "activeExperiments": 3
  },
  "sdkConfig": {                    // Object - SDK configuration
    "enabledEnvironments": ["production", "staging"],
    "defaultTrafficAllocation": 100
  },
  "createdAt": ISODate("2024-01-20"),
  "updatedAt": ISODate("2024-12-18")
}`,
  },
  {
    name: "experiments",
    description: "A/B tests and multivariate experiments",
    document: `{
  "_id": ObjectId,
  "experimentId": "exp_abc123",     // String, unique
  "projectId": ObjectId("proj_1"),  // ObjectId, reference to projects
  "name": "Checkout Button Color",  // String, required
  "key": "checkout_button_test",    // String, unique within project
  "description": "Testing button colors",  // String | null
  "status": "running",              // Enum: "draft" | "running" | "paused" | "completed"
  "type": "a/b",                    // Enum: "a/b" | "multivariate" | "split-url"
  "traffic": 80,                    // Number (0-100 percentage)
  "variants": [                     // Array - embedded subdocuments
    {
      "variantId": "var_control",
      "name": "Control",
      "isControl": true,
      "traffic": 50,
      "payload": null,
      "stats": {
        "visitors": 12500,
        "conversions": 875,
        "conversionRate": 7.0
      }
    },
    {
      "variantId": "var_green",
      "name": "Green Button",
      "isControl": false,
      "traffic": 50,
      "payload": {
        "buttonColor": "#22c55e",
        "buttonText": "Complete Purchase"
      },
      "stats": {
        "visitors": 12480,
        "conversions": 998,
        "conversionRate": 8.0
      }
    }
  ],
  "metrics": {                      // Object - aggregated metrics
    "primaryGoal": "purchase",
    "secondaryGoals": ["add_to_cart", "newsletter_signup"],
    "overallConversionRate": 7.5,
    "improvement": 14.3,
    "confidence": 96.8,
    "winner": "var_green",
    "isSignificant": true
  },
  "targeting": {                    // Object | null - targeting rules
    "devices": ["desktop", "mobile"],
    "countries": ["US", "CA", "UK"],
    "browsers": ["chrome", "firefox", "safari"],
    "customAttributes": {
      "plan": ["pro", "enterprise"],
      "isNewUser": true
    },
    "excludeUserIds": ["user_test_1"]
  },
  "schedule": {                     // Object - scheduling
    "startDate": ISODate("2024-12-01"),
    "endDate": ISODate("2024-12-31"),
    "autoStop": true,
    "minSampleSize": 10000,
    "maxDuration": 30
  },
  "createdBy": ObjectId("user_1"),
  "createdAt": ISODate("2024-12-01"),
  "updatedAt": ISODate("2024-12-20")
}`,
  },
  {
    name: "featureFlags",
    description: "Feature flags for controlled rollouts",
    document: `{
  "_id": ObjectId,
  "flagId": "flag_abc123",          // String, unique
  "projectId": ObjectId("proj_1"),  // ObjectId, reference to projects
  "key": "new_dashboard",           // String, unique within project
  "name": "New Dashboard UI",       // String, required
  "description": "Redesigned dashboard",  // String | null
  "enabled": true,                  // Boolean
  "type": "boolean",                // Enum: "boolean" | "string" | "number" | "json"
  "defaultValue": false,            // Any - matches type
  "environments": {                 // Object - per-environment config
    "production": {
      "enabled": true,
      "percentage": 25
    },
    "staging": {
      "enabled": true,
      "percentage": 100
    },
    "development": {
      "enabled": true,
      "percentage": 100
    }
  },
  "targeting": {                    // Object - targeting rules
    "percentage": 25,
    "userIds": ["user_beta_1", "user_beta_2"],
    "attributes": {
      "plan": {
        "operator": "in",
        "values": ["pro", "enterprise"]
      },
      "country": {
        "operator": "equals",
        "value": "US"
      }
    },
    "segments": ["beta_users", "internal_team"]
  },
  "variants": [                     // Array | null - for multivariate flags
    {
      "key": "variant_a",
      "value": { "layout": "grid" },
      "percentage": 50
    },
    {
      "key": "variant_b",
      "value": { "layout": "list" },
      "percentage": 50
    }
  ],
  "tags": ["ui", "dashboard", "beta"],
  "createdBy": ObjectId("user_1"),
  "createdAt": ISODate("2024-11-15"),
  "updatedAt": ISODate("2024-12-18")
}`,
  },
  {
    name: "events",
    description: "Analytics events and conversions tracking",
    document: `{
  "_id": ObjectId,
  "eventId": "evt_abc123",          // String, unique
  "projectId": ObjectId("proj_1"),  // ObjectId, reference to projects
  "experimentId": ObjectId("exp_1") | null,  // ObjectId | null
  "variantId": "var_green" | null,  // String | null
  "flagId": ObjectId("flag_1") | null,  // ObjectId | null
  "userId": "client_user_12345",    // String, required (client-side user ID)
  "sessionId": "sess_xyz789",       // String | null
  "eventName": "purchase",          // String, required
  "eventType": "conversion",        // Enum: "pageview" | "click" | "conversion" | "custom"
  "properties": {                   // Object | null - custom properties
    "productId": "prod_123",
    "category": "electronics",
    "quantity": 2
  },
  "revenue": {                      // Object | null - revenue data
    "amount": 149.99,
    "currency": "USD"
  },
  "metadata": {                     // Object - client metadata
    "userAgent": "Mozilla/5.0...",
    "ipAddress": "192.168.1.x",
    "country": "US",
    "city": "New York",
    "device": "desktop",
    "browser": "chrome",
    "browserVersion": "120.0",
    "os": "macOS",
    "osVersion": "14.0",
    "screenResolution": "1920x1080",
    "language": "en-US",
    "referrer": "https://google.com"
  },
  "timestamp": ISODate("2024-12-20T14:30:00Z"),
  "processedAt": ISODate("2024-12-20T14:30:05Z")
}`,
  },
  {
    name: "apiKeys",
    description: "API keys for SDK authentication",
    document: `{
  "_id": ObjectId,
  "keyId": "key_abc123",            // String, unique
  "projectId": ObjectId("proj_1"),  // ObjectId, reference to projects
  "name": "Production SDK Key",     // String, required
  "keyHash": "sha256_hashed...",    // String, required (never store raw key)
  "keyPrefix": "pk_live_",          // String - for display purposes
  "environment": "production",      // Enum: "production" | "staging" | "development"
  "permissions": [                  // Array<String> - scopes
    "experiments:read",
    "flags:read",
    "events:write"
  ],
  "rateLimit": {                    // Object - rate limiting
    "requestsPerMinute": 1000,
    "requestsPerDay": 100000
  },
  "usage": {                        // Object - usage stats
    "totalRequests": 1250000,
    "requestsToday": 45230,
    "lastUsed": ISODate("2024-12-20T15:45:00Z")
  },
  "expiresAt": ISODate("2025-12-20") | null,
  "createdBy": ObjectId("user_1"),
  "createdAt": ISODate("2024-01-20"),
  "revokedAt": null                 // ISODate | null
}`,
  },
  {
    name: "auditLogs",
    description: "Audit trail for compliance and debugging",
    document: `{
  "_id": ObjectId,
  "logId": "log_abc123",            // String, unique
  "workspaceId": ObjectId("ws_1"),  // ObjectId, reference to workspaces
  "projectId": ObjectId("proj_1") | null,  // ObjectId | null
  "action": "experiment.created",   // String, required (dot notation)
  "category": "experiments",        // Enum: "experiments" | "flags" | "api_keys" | "team" | "projects" | "settings"
  "description": "Created experiment 'Checkout Button Test'",  // String
  "actor": {                        // Object - who performed action
    "userId": ObjectId("user_1"),
    "email": "john@example.com",
    "name": "John Doe",
    "avatar": "https://..."
  },
  "resource": {                     // Object - affected resource
    "type": "experiment",
    "id": "exp_abc123",
    "name": "Checkout Button Test"
  },
  "changes": {                      // Object | null - before/after for updates
    "before": {
      "status": "draft"
    },
    "after": {
      "status": "running"
    }
  },
  "context": {                      // Object - request context
    "ipAddress": "192.168.1.100",
    "userAgent": "Mozilla/5.0...",
    "requestId": "req_xyz789",
    "source": "dashboard"           // Enum: "dashboard" | "api" | "sdk" | "system"
  },
  "timestamp": ISODate("2024-12-20T10:30:00Z")
}`,
  },
  {
    name: "segments",
    description: "User segments for targeting",
    document: `{
  "_id": ObjectId,
  "segmentId": "seg_abc123",        // String, unique
  "projectId": ObjectId("proj_1"),  // ObjectId, reference to projects
  "name": "Beta Users",             // String, required
  "description": "Users in beta program",  // String | null
  "type": "dynamic",                // Enum: "static" | "dynamic"
  "rules": [                        // Array - for dynamic segments
    {
      "attribute": "plan",
      "operator": "in",
      "values": ["pro", "enterprise"]
    },
    {
      "attribute": "signupDate",
      "operator": "after",
      "value": "2024-06-01"
    }
  ],
  "userIds": [                      // Array<String> - for static segments
    "user_1",
    "user_2"
  ],
  "estimatedSize": 2500,            // Number - cached count
  "lastCalculated": ISODate("2024-12-20"),
  "createdAt": ISODate("2024-06-15"),
  "updatedAt": ISODate("2024-12-20")
}`,
  },
  {
    name: "webhooks",
    description: "Webhook configurations for integrations",
    document: `{
  "_id": ObjectId,
  "webhookId": "wh_abc123",         // String, unique
  "projectId": ObjectId("proj_1"),  // ObjectId, reference to projects
  "name": "Slack Notifications",    // String, required
  "url": "https://hooks.slack.com/...",  // String, required
  "secret": "whsec_encrypted...",   // String - encrypted webhook secret
  "events": [                       // Array<String> - subscribed events
    "experiment.started",
    "experiment.completed",
    "flag.toggled"
  ],
  "headers": {                      // Object | null - custom headers
    "X-Custom-Header": "value"
  },
  "enabled": true,                  // Boolean
  "retryPolicy": {                  // Object - retry configuration
    "maxRetries": 3,
    "retryDelay": 60
  },
  "stats": {                        // Object - delivery stats
    "totalDeliveries": 156,
    "successfulDeliveries": 154,
    "failedDeliveries": 2,
    "lastDelivery": ISODate("2024-12-20T12:00:00Z"),
    "lastStatus": 200
  },
  "createdAt": ISODate("2024-03-10"),
  "updatedAt": ISODate("2024-12-20")
}`,
  },
]

const noSqlIndexes = `// users collection indexes
db.users.createIndex({ "email": 1 }, { unique: true })
db.users.createIndex({ "userId": 1 }, { unique: true })
db.users.createIndex({ "workspaces": 1 })
db.users.createIndex({ "status": 1 })

// workspaces collection indexes
db.workspaces.createIndex({ "workspaceId": 1 }, { unique: true })
db.workspaces.createIndex({ "slug": 1 }, { unique: true })
db.workspaces.createIndex({ "members.userId": 1 })

// projects collection indexes
db.projects.createIndex({ "projectId": 1 }, { unique: true })
db.projects.createIndex({ "workspaceId": 1 })
db.projects.createIndex({ "workspaceId": 1, "slug": 1 }, { unique: true })
db.projects.createIndex({ "members": 1 })

// experiments collection indexes
db.experiments.createIndex({ "experimentId": 1 }, { unique: true })
db.experiments.createIndex({ "projectId": 1 })
db.experiments.createIndex({ "projectId": 1, "key": 1 }, { unique: true })
db.experiments.createIndex({ "status": 1 })
db.experiments.createIndex({ "projectId": 1, "status": 1 })
db.experiments.createIndex({ "createdAt": -1 })

// featureFlags collection indexes
db.featureFlags.createIndex({ "flagId": 1 }, { unique: true })
db.featureFlags.createIndex({ "projectId": 1 })
db.featureFlags.createIndex({ "projectId": 1, "key": 1 }, { unique: true })
db.featureFlags.createIndex({ "enabled": 1 })
db.featureFlags.createIndex({ "tags": 1 })

// events collection indexes (high-volume, optimize for writes)
db.events.createIndex({ "eventId": 1 }, { unique: true })
db.events.createIndex({ "projectId": 1, "timestamp": -1 })
db.events.createIndex({ "experimentId": 1, "timestamp": -1 })
db.events.createIndex({ "userId": 1, "timestamp": -1 })
db.events.createIndex({ "eventName": 1, "timestamp": -1 })
db.events.createIndex({ "timestamp": -1 }, { expireAfterSeconds: 7776000 }) // 90-day TTL

// apiKeys collection indexes
db.apiKeys.createIndex({ "keyId": 1 }, { unique: true })
db.apiKeys.createIndex({ "projectId": 1 })
db.apiKeys.createIndex({ "keyHash": 1 }, { unique: true })
db.apiKeys.createIndex({ "environment": 1 })

// auditLogs collection indexes
db.auditLogs.createIndex({ "logId": 1 }, { unique: true })
db.auditLogs.createIndex({ "workspaceId": 1, "timestamp": -1 })
db.auditLogs.createIndex({ "projectId": 1, "timestamp": -1 })
db.auditLogs.createIndex({ "actor.userId": 1, "timestamp": -1 })
db.auditLogs.createIndex({ "action": 1 })
db.auditLogs.createIndex({ "category": 1 })
db.auditLogs.createIndex({ "timestamp": -1 }, { expireAfterSeconds: 31536000 }) // 1-year TTL

// segments collection indexes
db.segments.createIndex({ "segmentId": 1 }, { unique: true })
db.segments.createIndex({ "projectId": 1 })

// webhooks collection indexes
db.webhooks.createIndex({ "webhookId": 1 }, { unique: true })
db.webhooks.createIndex({ "projectId": 1 })
db.webhooks.createIndex({ "events": 1 })`

export default function ApiReferencePage() {
  const [selectedType, setSelectedType] = useState<string>("Project")

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">API Reference</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Complete reference of all API endpoints, data types, and request/response schemas.
        </p>
      </div>

      <Tabs defaultValue="endpoints" className="space-y-6">
        <TabsList>
          <TabsTrigger value="endpoints" className="gap-2">
            <Server className="h-4 w-4" />
            Endpoints
          </TabsTrigger>
          <TabsTrigger value="types" className="gap-2">
            <FileJson className="h-4 w-4" />
            Data Types
          </TabsTrigger>
          <TabsTrigger value="database" className="gap-2">
            <Database className="h-4 w-4" />
            Database Schema
          </TabsTrigger>
          <TabsTrigger value="noSql" className="gap-2">
            <Database className="h-4 w-4" />
            NoSQL Collections
          </TabsTrigger>
        </TabsList>

        {/* Endpoints Tab */}
        <TabsContent value="endpoints" className="space-y-6">
          <Card className="border-border bg-card/50">
            <CardHeader>
              <CardTitle>Base URL</CardTitle>
              <CardDescription>All API requests should be made to:</CardDescription>
            </CardHeader>
            <CardContent>
              <code className="rounded bg-secondary px-3 py-2 text-sm">https://api.aurasense.io/v1</code>
            </CardContent>
          </Card>

          {endpoints.map((category) => (
            <Card key={category.category} className="border-border bg-card/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <category.icon className="h-5 w-5 text-primary" />
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-24">Method</TableHead>
                      <TableHead>Endpoint</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {category.routes.map((route, idx) => (
                      <TableRow key={idx}>
                        <TableCell>
                          <Badge variant="outline" className={methodColors[route.method]}>
                            {route.method}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <code className="text-sm">{route.path}</code>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{route.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Data Types Tab */}
        <TabsContent value="types" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
            <Card className="h-fit border-border bg-card/50">
              <CardHeader className="pb-3">
                <CardTitle className="text-sm">Data Types</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <ScrollArea className="h-[400px]">
                  <div className="space-y-1 p-3 pt-0">
                    {Object.keys(dataTypes).map((type) => (
                      <button
                        key={type}
                        onClick={() => setSelectedType(type)}
                        className={`w-full rounded-md px-3 py-2 text-left text-sm transition-colors ${
                          selectedType === type ? "bg-primary text-primary-foreground" : "hover:bg-secondary"
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card className="border-border bg-card/50">
              <CardHeader>
                <CardTitle>{selectedType}</CardTitle>
                <CardDescription>{dataTypes[selectedType as keyof typeof dataTypes]?.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Field</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead className="w-24">Required</TableHead>
                      <TableHead>Description</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {dataTypes[selectedType as keyof typeof dataTypes]?.fields.map((field) => (
                      <TableRow key={field.name}>
                        <TableCell>
                          <code className="text-sm text-primary">{field.name}</code>
                        </TableCell>
                        <TableCell>
                          <code className="text-sm text-muted-foreground">{field.type}</code>
                        </TableCell>
                        <TableCell>
                          {field.required ? (
                            <Badge
                              variant="outline"
                              className="border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                            >
                              Yes
                            </Badge>
                          ) : (
                            <Badge variant="outline" className="border-border">
                              No
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-muted-foreground">{field.description}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>

                {/* TypeScript Interface */}
                <div className="mt-6">
                  <h4 className="mb-3 text-sm font-semibold">TypeScript Interface</h4>
                  <pre className="overflow-x-auto rounded-lg bg-secondary/50 p-4 text-sm">
                    <code>
                      {generateTypeScriptInterface(selectedType, dataTypes[selectedType as keyof typeof dataTypes])}
                    </code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Database Schema Tab - Replaced with NoSQL Collections */}
        <TabsContent value="database" className="space-y-6">
          <Card className="border-border bg-card/50">
            <CardHeader>
              <CardTitle>NoSQL Database Collections</CardTitle>
              <CardDescription>
                AuraSense uses a document-based NoSQL database. Below are the required collections and their document
                schemas.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="rounded-lg bg-secondary/30 p-4">
                <h4 className="mb-2 font-semibold">Supported Databases</h4>
                <div className="flex flex-wrap gap-2">
                  <Badge variant="outline" className="bg-green-500/10 text-green-400">
                    MongoDB (Recommended)
                  </Badge>
                  <Badge variant="outline">MongoDB Atlas</Badge>
                  <Badge variant="outline">Amazon DocumentDB</Badge>
                  <Badge variant="outline">Azure Cosmos DB</Badge>
                  <Badge variant="outline">Firebase Firestore</Badge>
                </div>
              </div>

              {/* Collections Overview */}
              <div>
                <h4 className="mb-3 font-semibold">Collections Overview</h4>
                <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {noSqlCollections.map((collection) => (
                    <Card key={collection.name} className="border-border">
                      <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-sm">
                          <Database className="h-4 w-4 text-primary" />
                          {collection.name}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-xs text-muted-foreground">{collection.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Document Schemas */}
              <div>
                <h4 className="mb-3 font-semibold">Document Schemas</h4>
                <div className="space-y-4">
                  {noSqlCollections.map((collection) => (
                    <Card key={collection.name} className="border-border bg-card/50">
                      <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-base">
                          <Database className="h-4 w-4 text-primary" />
                          {collection.name}
                        </CardTitle>
                        <CardDescription>{collection.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <pre className="overflow-auto rounded-lg bg-zinc-950 p-4 text-sm text-zinc-100">
                          <code>{collection.document}</code>
                        </pre>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Indexes */}
              <div>
                <h4 className="mb-3 font-semibold">Recommended Indexes</h4>
                <pre className="overflow-auto rounded-lg bg-zinc-950 p-4 text-sm text-zinc-100">
                  <code>{noSqlIndexes}</code>
                </pre>
              </div>

              {/* Entity Relationships */}
              <div>
                <h4 className="mb-3 font-semibold">Document Relationships</h4>
                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-border">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Embedded Documents</CardTitle>
                      <CardDescription className="text-xs">Data stored within parent document</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <ul className="space-y-1">
                        <li>• Experiment → Variants (embedded array)</li>
                        <li>• Experiment → Metrics (embedded object)</li>
                        <li>• Workspace → Members (embedded array)</li>
                        <li>• FeatureFlag → Environments (embedded object)</li>
                        <li>• Event → Metadata (embedded object)</li>
                        <li>• AuditLog → Actor, Resource (embedded)</li>
                      </ul>
                    </CardContent>
                  </Card>
                  <Card className="border-border">
                    <CardHeader className="pb-2">
                      <CardTitle className="text-sm">Referenced Documents</CardTitle>
                      <CardDescription className="text-xs">ObjectId references to other collections</CardDescription>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      <ul className="space-y-1">
                        <li>• Project → Workspace (workspaceId)</li>
                        <li>• Experiment → Project (projectId)</li>
                        <li>• FeatureFlag → Project (projectId)</li>
                        <li>• Event → Project, Experiment (projectId, experimentId)</li>
                        <li>• ApiKey → Project (projectId)</li>
                        <li>• AuditLog → Workspace, Project (workspaceId, projectId)</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Data Types Reference */}
              <div>
                <h4 className="mb-3 font-semibold">MongoDB Data Types Reference</h4>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Type</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Example</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell>
                        <code className="text-xs">ObjectId</code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">12-byte unique identifier</TableCell>
                      <TableCell>
                        <code className="text-xs">ObjectId(&quot;507f1f77bcf86cd799439011&quot;)</code>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <code className="text-xs">String</code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">UTF-8 text</TableCell>
                      <TableCell>
                        <code className="text-xs">&quot;Hello World&quot;</code>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <code className="text-xs">Number</code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">64-bit floating point</TableCell>
                      <TableCell>
                        <code className="text-xs">42, 3.14</code>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <code className="text-xs">Boolean</code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">True or false</TableCell>
                      <TableCell>
                        <code className="text-xs">true, false</code>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <code className="text-xs">ISODate</code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">UTC datetime</TableCell>
                      <TableCell>
                        <code className="text-xs">ISODate(&quot;2024-12-20T10:30:00Z&quot;)</code>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <code className="text-xs">Array</code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">Ordered list of values</TableCell>
                      <TableCell>
                        <code className="text-xs">[&quot;a&quot;, &quot;b&quot;, &quot;c&quot;]</code>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <code className="text-xs">Object</code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">Embedded document</TableCell>
                      <TableCell>
                        <code className="text-xs">{`{ key: "value" }`}</code>
                      </TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell>
                        <code className="text-xs">null</code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">Null or missing value</TableCell>
                      <TableCell>
                        <code className="text-xs">null</code>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* NoSQL Collections Tab */}
        <TabsContent value="noSql" className="space-y-6">
          <Card className="border-border bg-card/50">
            <CardHeader>
              <CardTitle>NoSQL Collections</CardTitle>
              <CardDescription>
                AuraSense also uses a NoSQL database structure. Below are the required collections and their documents.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {noSqlCollections.map((collection) => (
                <div key={collection.name} className="rounded-lg bg-secondary/30 p-4">
                  <h4 className="mb-2 font-semibold">{collection.name}</h4>
                  <pre className="max-h-[600px] overflow-auto rounded-lg bg-zinc-950 p-4 text-sm text-zinc-100">
                    <code>{collection.document}</code>
                  </pre>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function generateTypeScriptInterface(name: string, type: (typeof dataTypes)[keyof typeof dataTypes]) {
  if (!type) return ""
  const fields = type.fields
    .map(
      (f) => `  ${f.name}${f.required ? "" : "?"}: ${f.type.replace("datetime", "string").replace("enum", "string")};`,
    )
    .join("\n")
  return `interface ${name} {\n${fields}\n}`
}
