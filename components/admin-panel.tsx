"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Settings,
  Users,
  Shield,
  Activity,
  Database,
  Eye,
  UserPlus,
  Trash2,
  Edit,
  Download,
  Upload,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Clock,
} from "lucide-react"

interface SystemUser {
  id: string
  name: string
  email: string
  role: "admin" | "controller" | "operator" | "viewer"
  status: "active" | "inactive" | "suspended"
  lastLogin: Date
  permissions: string[]
}

interface SystemMetrics {
  uptime: number
  responseTime: number
  dataProcessed: number
  activeUsers: number
  systemLoad: number
  memoryUsage: number
  diskUsage: number
}

interface AuditLog {
  id: string
  timestamp: Date
  user: string
  action: string
  resource: string
  details: string
  severity: "info" | "warning" | "error"
}

export function AdminPanel() {
  const [users, setUsers] = useState<SystemUser[]>([])
  const [metrics, setMetrics] = useState<SystemMetrics>({
    uptime: 99.8,
    responseTime: 145,
    dataProcessed: 2.4,
    activeUsers: 23,
    systemLoad: 68,
    memoryUsage: 72,
    diskUsage: 45,
  })
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([])
  const [systemSettings, setSystemSettings] = useState({
    autoOptimization: true,
    realTimeUpdates: true,
    alertNotifications: true,
    dataRetention: "90",
    maxConcurrentUsers: "100",
    backupFrequency: "daily",
  })

  const names = [
    "John Smith",
    "Sarah Johnson",
    "Mike Davis",
    "Emily Brown",
    "David Wilson",
    "Lisa Anderson",
    "Tom Miller",
    "Anna Garcia",
  ]

  useEffect(() => {
    const generateUsers = (): SystemUser[] => {
      const roles: SystemUser["role"][] = ["admin", "controller", "operator", "viewer"]

      return names.map((name, index) => ({
        id: `user-${index}`,
        name,
        email: `${name.toLowerCase().replace(" ", ".")}@traffic.gov`,
        role: roles[Math.floor(Math.random() * roles.length)],
        status: Math.random() > 0.8 ? "inactive" : "active",
        lastLogin: new Date(Date.now() - Math.random() * 86400000 * 7), // Last 7 days
        permissions: ["read", "write", "manage"],
      }))
    }

    const generateAuditLogs = (): AuditLog[] => {
      const actions = [
        "User login",
        "Signal optimization",
        "Incident reported",
        "Route calculated",
        "System backup",
        "Settings updated",
        "User created",
        "Data export",
      ]
      const resources = ["Traffic Signals", "User Management", "Incident System", "Route Calculator", "System Config"]

      const logs: AuditLog[] = []
      for (let i = 0; i < 20; i++) {
        logs.push({
          id: `log-${i}`,
          timestamp: new Date(Date.now() - Math.random() * 86400000 * 3), // Last 3 days
          user: names[Math.floor(Math.random() * names.length)],
          action: actions[Math.floor(Math.random() * actions.length)],
          resource: resources[Math.floor(Math.random() * resources.length)],
          details: "Operation completed successfully",
          severity: Math.random() > 0.8 ? "error" : Math.random() > 0.6 ? "warning" : "info",
        })
      }

      return logs.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    }

    setUsers(generateUsers())
    setAuditLogs(generateAuditLogs())

    // Update metrics periodically
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        ...prev,
        responseTime: Math.max(100, Math.min(300, prev.responseTime + (Math.random() - 0.5) * 20)),
        systemLoad: Math.max(30, Math.min(90, prev.systemLoad + (Math.random() - 0.5) * 10)),
        memoryUsage: Math.max(50, Math.min(85, prev.memoryUsage + (Math.random() - 0.5) * 5)),
        activeUsers: Math.max(15, Math.min(35, prev.activeUsers + Math.floor((Math.random() - 0.5) * 4))),
      }))
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const performanceData = [
    { time: "00:00", cpu: 45, memory: 62, network: 23 },
    { time: "04:00", cpu: 32, memory: 58, network: 18 },
    { time: "08:00", cpu: 78, memory: 72, network: 45 },
    { time: "12:00", cpu: 85, memory: 78, network: 52 },
    { time: "16:00", cpu: 92, memory: 82, network: 58 },
    { time: "20:00", cpu: 68, memory: 75, network: 38 },
  ]

  const incidentData = [
    { name: "Accidents", value: 35, color: "#ef4444" },
    { name: "Construction", value: 25, color: "#f97316" },
    { name: "Signal Issues", value: 20, color: "#eab308" },
    { name: "Weather", value: 15, color: "#3b82f6" },
    { name: "Other", value: 5, color: "#6b7280" },
  ]

  const getRoleBadge = (role: SystemUser["role"]) => {
    switch (role) {
      case "admin":
        return { variant: "destructive" as const, label: "Admin" }
      case "controller":
        return { variant: "default" as const, label: "Controller" }
      case "operator":
        return { variant: "secondary" as const, label: "Operator" }
      case "viewer":
        return { variant: "outline" as const, label: "Viewer" }
    }
  }

  const getStatusBadge = (status: SystemUser["status"]) => {
    switch (status) {
      case "active":
        return { variant: "default" as const, label: "Active", color: "text-green-600" }
      case "inactive":
        return { variant: "secondary" as const, label: "Inactive", color: "text-gray-600" }
      case "suspended":
        return { variant: "destructive" as const, label: "Suspended", color: "text-red-600" }
    }
  }

  const getSeverityIcon = (severity: AuditLog["severity"]) => {
    switch (severity) {
      case "info":
        return <CheckCircle className="w-4 h-4 text-blue-600" />
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />
      case "error":
        return <AlertTriangle className="w-4 h-4 text-red-600" />
    }
  }

  const getSystemHealthColor = (value: number) => {
    if (value < 50) return "text-green-600"
    if (value < 80) return "text-yellow-600"
    return "text-red-600"
  }

  const activeUsers = users.filter((u) => u.status === "active").length
  const adminUsers = users.filter((u) => u.role === "admin").length

  return (
    <div className="space-y-6">
      {/* System Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">System Uptime</p>
                <p className="text-2xl font-bold text-green-600">{metrics.uptime}%</p>
              </div>
              <Activity className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Response Time</p>
                <p className={`text-2xl font-bold ${getSystemHealthColor(metrics.responseTime)}`}>
                  {metrics.responseTime}ms
                </p>
              </div>
              <Clock className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Users</p>
                <p className="text-2xl font-bold">{metrics.activeUsers}</p>
              </div>
              <Users className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Data Processed</p>
                <p className="text-2xl font-bold text-purple-600">{metrics.dataProcessed}M</p>
              </div>
              <Database className="w-8 h-8 text-purple-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="dashboard" className="w-full">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
          <TabsTrigger value="users">User Management</TabsTrigger>
          <TabsTrigger value="system">System Health</TabsTrigger>
          <TabsTrigger value="audit">Audit Logs</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="dashboard" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>System Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={performanceData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="time" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line type="monotone" dataKey="cpu" stroke="#ef4444" strokeWidth={2} name="CPU %" />
                      <Line type="monotone" dataKey="memory" stroke="#3b82f6" strokeWidth={2} name="Memory %" />
                      <Line type="monotone" dataKey="network" stroke="#10b981" strokeWidth={2} name="Network %" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Incident Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={incidentData}
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      >
                        {incidentData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">System Load</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Progress value={metrics.systemLoad} className="flex-1" />
                      <span className={`font-semibold ${getSystemHealthColor(metrics.systemLoad)}`}>
                        {metrics.systemLoad}%
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Memory Usage</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Progress value={metrics.memoryUsage} className="flex-1" />
                      <span className={`font-semibold ${getSystemHealthColor(metrics.memoryUsage)}`}>
                        {metrics.memoryUsage}%
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Disk Usage</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Progress value={metrics.diskUsage} className="flex-1" />
                      <span className="font-semibold text-green-600">{metrics.diskUsage}%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="users" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  User Management
                </CardTitle>
                <Button className="flex items-center gap-2">
                  <UserPlus className="w-4 h-4" />
                  Add User
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => {
                  const roleInfo = getRoleBadge(user.role)
                  const statusInfo = getStatusBadge(user.status)

                  return (
                    <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-semibold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <h4 className="font-medium">{user.name}</h4>
                          <p className="text-sm text-muted-foreground">{user.email}</p>
                          <p className="text-xs text-muted-foreground">
                            Last login: {user.lastLogin.toLocaleDateString()}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <Badge {...roleInfo}>{roleInfo.label}</Badge>
                        <Badge {...statusInfo} className={statusInfo.color}>
                          {statusInfo.label}
                        </Badge>
                        <div className="flex items-center gap-1">
                          <Button size="sm" variant="outline">
                            <Edit className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Eye className="w-3 h-3" />
                          </Button>
                          <Button size="sm" variant="outline">
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Total Users</p>
                    <p className="text-2xl font-bold">{users.length}</p>
                  </div>
                  <Users className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Active Users</p>
                    <p className="text-2xl font-bold text-green-600">{activeUsers}</p>
                  </div>
                  <CheckCircle className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Administrators</p>
                    <p className="text-2xl font-bold text-red-600">{adminUsers}</p>
                  </div>
                  <Shield className="w-8 h-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Activity className="w-5 h-5" />
                System Health Monitor
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">CPU Usage</span>
                      <span className={`text-sm ${getSystemHealthColor(metrics.systemLoad)}`}>
                        {metrics.systemLoad}%
                      </span>
                    </div>
                    <Progress value={metrics.systemLoad} />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Memory Usage</span>
                      <span className={`text-sm ${getSystemHealthColor(metrics.memoryUsage)}`}>
                        {metrics.memoryUsage}%
                      </span>
                    </div>
                    <Progress value={metrics.memoryUsage} />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Disk Usage</span>
                      <span className="text-sm text-green-600">{metrics.diskUsage}%</span>
                    </div>
                    <Progress value={metrics.diskUsage} />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm font-medium">Database Status</span>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Online
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm font-medium">API Services</span>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Operational
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <span className="text-sm font-medium">Real-time Updates</span>
                    <Badge variant="default">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Eye className="w-5 h-5" />
                Audit Logs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {auditLogs.map((log) => (
                  <div key={log.id} className="flex items-center gap-3 p-3 border rounded-lg">
                    {getSeverityIcon(log.severity)}
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{log.action}</span>
                        <span className="text-sm text-muted-foreground">by {log.user}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {log.resource} • {log.details}
                      </p>
                    </div>
                    <div className="text-xs text-muted-foreground">{log.timestamp.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="w-5 h-5" />
                System Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Auto Optimization</Label>
                      <p className="text-xs text-muted-foreground">Automatically optimize traffic signals</p>
                    </div>
                    <Switch
                      checked={systemSettings.autoOptimization}
                      onCheckedChange={(checked) =>
                        setSystemSettings((prev) => ({ ...prev, autoOptimization: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Real-time Updates</Label>
                      <p className="text-xs text-muted-foreground">Enable live data streaming</p>
                    </div>
                    <Switch
                      checked={systemSettings.realTimeUpdates}
                      onCheckedChange={(checked) =>
                        setSystemSettings((prev) => ({ ...prev, realTimeUpdates: checked }))
                      }
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <Label className="text-sm font-medium">Alert Notifications</Label>
                      <p className="text-xs text-muted-foreground">Send system alerts</p>
                    </div>
                    <Switch
                      checked={systemSettings.alertNotifications}
                      onCheckedChange={(checked) =>
                        setSystemSettings((prev) => ({ ...prev, alertNotifications: checked }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Data Retention (days)</Label>
                    <Input
                      type="number"
                      value={systemSettings.dataRetention}
                      onChange={(e) => setSystemSettings((prev) => ({ ...prev, dataRetention: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Max Concurrent Users</Label>
                    <Input
                      type="number"
                      value={systemSettings.maxConcurrentUsers}
                      onChange={(e) => setSystemSettings((prev) => ({ ...prev, maxConcurrentUsers: e.target.value }))}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>Backup Frequency</Label>
                    <Select
                      value={systemSettings.backupFrequency}
                      onValueChange={(value) => setSystemSettings((prev) => ({ ...prev, backupFrequency: value }))}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Hourly</SelectItem>
                        <SelectItem value="daily">Daily</SelectItem>
                        <SelectItem value="weekly">Weekly</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t">
                <Button className="flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Export Config
                </Button>
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <Upload className="w-4 h-4" />
                  Import Config
                </Button>
                <Button variant="outline" className="flex items-center gap-2 bg-transparent">
                  <RefreshCw className="w-4 h-4" />
                  Reset to Default
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
