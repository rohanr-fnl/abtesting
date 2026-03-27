"use client"

import type React from "react"

import { useState } from "react"
import { mockAuditLogs, mockProjects } from "@/lib/mock-data"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Search,
  Download,
  Filter,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Flag,
  Key,
  Users,
  Settings,
  FolderOpen,
  LogIn,
  Eye,
  Play,
  Pause,
  CheckCircle,
  Plus,
  ToggleRight,
  Pencil,
} from "lucide-react"

const actionIcons: Record<string, React.ReactNode> = {
  "experiment.created": <Plus className="h-4 w-4 text-green-400" />,
  "experiment.started": <Play className="h-4 w-4 text-blue-400" />,
  "experiment.paused": <Pause className="h-4 w-4 text-yellow-400" />,
  "experiment.completed": <CheckCircle className="h-4 w-4 text-green-400" />,
  "experiment.variant_added": <Plus className="h-4 w-4 text-purple-400" />,
  "flag.created": <Plus className="h-4 w-4 text-green-400" />,
  "flag.toggled": <ToggleRight className="h-4 w-4 text-blue-400" />,
  "api_key.created": <Key className="h-4 w-4 text-green-400" />,
  "team.member_invited": <Users className="h-4 w-4 text-blue-400" />,
  "project.created": <FolderOpen className="h-4 w-4 text-green-400" />,
  "settings.updated": <Settings className="h-4 w-4 text-yellow-400" />,
  "user.login": <LogIn className="h-4 w-4 text-gray-400" />,
}

const resourceIcons: Record<string, React.ReactNode> = {
  experiment: <FlaskConical className="h-4 w-4" />,
  flag: <Flag className="h-4 w-4" />,
  api_key: <Key className="h-4 w-4" />,
  team_member: <Users className="h-4 w-4" />,
  project: <FolderOpen className="h-4 w-4" />,
  workspace: <Settings className="h-4 w-4" />,
  auth: <LogIn className="h-4 w-4" />,
}

const actionLabels: Record<string, { label: string; color: string }> = {
  "experiment.created": { label: "Created", color: "bg-green-500/20 text-green-400" },
  "experiment.started": { label: "Started", color: "bg-blue-500/20 text-blue-400" },
  "experiment.paused": { label: "Paused", color: "bg-yellow-500/20 text-yellow-400" },
  "experiment.completed": { label: "Completed", color: "bg-green-500/20 text-green-400" },
  "experiment.variant_added": { label: "Modified", color: "bg-purple-500/20 text-purple-400" },
  "flag.created": { label: "Created", color: "bg-green-500/20 text-green-400" },
  "flag.toggled": { label: "Toggled", color: "bg-blue-500/20 text-blue-400" },
  "api_key.created": { label: "Created", color: "bg-green-500/20 text-green-400" },
  "team.member_invited": { label: "Invited", color: "bg-blue-500/20 text-blue-400" },
  "project.created": { label: "Created", color: "bg-green-500/20 text-green-400" },
  "settings.updated": { label: "Updated", color: "bg-yellow-500/20 text-yellow-400" },
  "user.login": { label: "Login", color: "bg-gray-500/20 text-gray-400" },
}

export function AuditContent() {
  const [searchQuery, setSearchQuery] = useState("")
  const [actionFilter, setActionFilter] = useState("all")
  const [projectFilter, setProjectFilter] = useState("all")
  const [selectedLog, setSelectedLog] = useState<(typeof mockAuditLogs)[0] | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const logsPerPage = 10

  const filteredLogs = mockAuditLogs.filter((log) => {
    const matchesSearch =
      log.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.user.email.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesAction = actionFilter === "all" || log.action.startsWith(actionFilter)

    const matchesProject =
      projectFilter === "all" || log.project?.id === projectFilter || (projectFilter === "workspace" && !log.project)

    return matchesSearch && matchesAction && matchesProject
  })

  const totalPages = Math.ceil(filteredLogs.length / logsPerPage)
  const paginatedLogs = filteredLogs.slice((currentPage - 1) * logsPerPage, currentPage * logsPerPage)

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getRelativeTime = (timestamp: string) => {
    const now = new Date()
    const date = new Date(timestamp)
    const diffMs = now.getTime() - date.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    return `${diffDays}d ago`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Audit Log</h1>
          <p className="text-muted-foreground">Track all actions and changes across your workspace</p>
        </div>
        <Button variant="outline" className="gap-2 bg-transparent">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Filters */}
      <Card className="border-border/50 bg-card/50">
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by description, user, or email..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="All Actions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="experiment">Experiments</SelectItem>
                <SelectItem value="flag">Feature Flags</SelectItem>
                <SelectItem value="api_key">API Keys</SelectItem>
                <SelectItem value="team">Team</SelectItem>
                <SelectItem value="project">Projects</SelectItem>
                <SelectItem value="settings">Settings</SelectItem>
                <SelectItem value="user">Auth</SelectItem>
              </SelectContent>
            </Select>
            <Select value={projectFilter} onValueChange={setProjectFilter}>
              <SelectTrigger className="w-full sm:w-[200px]">
                <FolderOpen className="mr-2 h-4 w-4" />
                <SelectValue placeholder="All Projects" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                <SelectItem value="workspace">Workspace-level</SelectItem>
                {mockProjects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    {project.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Audit Logs Table */}
      <Card className="border-border/50 bg-card/50">
        <CardHeader>
          <CardTitle>Activity History</CardTitle>
          <CardDescription>Showing {filteredLogs.length} audit log entries</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow className="border-border/50 hover:bg-transparent">
                <TableHead className="w-[300px]">Action</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Time</TableHead>
                <TableHead className="text-right">Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedLogs.map((log) => (
                <TableRow key={log.id} className="border-border/50">
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted">
                        {actionIcons[log.action] || <Pencil className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{log.description}</p>
                        <Badge
                          variant="secondary"
                          className={`mt-1 text-xs ${actionLabels[log.action]?.color || "bg-gray-500/20 text-gray-400"}`}
                        >
                          {actionLabels[log.action]?.label || log.action.split(".")[1]}
                        </Badge>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Avatar className="h-7 w-7">
                        <AvatarImage src={log.user.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-primary/20 text-xs">
                          {log.user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-medium">{log.user.name}</p>
                        <p className="text-xs text-muted-foreground">{log.user.email}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {log.project ? (
                      <Badge variant="outline" className="font-normal">
                        {log.project.name}
                      </Badge>
                    ) : (
                      <span className="text-muted-foreground text-sm">Workspace</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">{getRelativeTime(log.timestamp)}</p>
                      <p className="text-xs text-muted-foreground">{formatDate(log.timestamp)}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="ghost" size="sm" onClick={() => setSelectedLog(log)}>
                          <Eye className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[500px]">
                        <DialogHeader>
                          <DialogTitle>Audit Log Details</DialogTitle>
                          <DialogDescription>Full details for this audit event</DialogDescription>
                        </DialogHeader>
                        {selectedLog && (
                          <div className="space-y-4 pt-4">
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Event ID</p>
                                <p className="text-sm font-mono">{selectedLog.id}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Action</p>
                                <p className="text-sm font-mono">{selectedLog.action}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Description</p>
                              <p className="text-sm">{selectedLog.description}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">User</p>
                                <div className="flex items-center gap-2 mt-1">
                                  <Avatar className="h-6 w-6">
                                    <AvatarImage src={selectedLog.user.avatar || "/placeholder.svg"} />
                                    <AvatarFallback className="bg-primary/20 text-xs">
                                      {selectedLog.user.name
                                        .split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                    </AvatarFallback>
                                  </Avatar>
                                  <span className="text-sm">{selectedLog.user.name}</span>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Project</p>
                                <p className="text-sm">{selectedLog.project?.name || "Workspace-level"}</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Resource Type</p>
                                <div className="flex items-center gap-2 mt-1">
                                  {resourceIcons[selectedLog.resource.type]}
                                  <span className="text-sm capitalize">
                                    {selectedLog.resource.type.replace("_", " ")}
                                  </span>
                                </div>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">Resource Name</p>
                                <p className="text-sm">{selectedLog.resource.name}</p>
                              </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">IP Address</p>
                                <p className="text-sm font-mono">{selectedLog.ipAddress}</p>
                              </div>
                              <div>
                                <p className="text-sm font-medium text-muted-foreground">User Agent</p>
                                <p className="text-sm">{selectedLog.userAgent}</p>
                              </div>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-muted-foreground">Timestamp</p>
                              <p className="text-sm">{formatDate(selectedLog.timestamp)}</p>
                            </div>
                          </div>
                        )}
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-4">
              <p className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                >
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
