"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import {
  AlertTriangle,
  Car,
  Construction,
  Zap,
  MapPin,
  Clock,
  Send,
  Eye,
  CheckCircle,
  XCircle,
  Filter,
  Plus,
  MessageSquare,
} from "lucide-react"

interface IncidentReport {
  id: string
  type: "accident" | "construction" | "signal_failure" | "road_closure" | "weather" | "other"
  location: string
  coordinates: { lat: number; lng: number }
  severity: "low" | "medium" | "high" | "critical"
  status: "reported" | "verified" | "in_progress" | "resolved" | "dismissed"
  description: string
  reportedBy: string
  reportedAt: Date
  estimatedDuration: string
  affectedLanes: number
  trafficImpact: number
  images: string[]
  updates: IncidentUpdate[]
  assignedTo?: string
}

interface IncidentUpdate {
  id: string
  message: string
  timestamp: Date
  author: string
  type: "status_change" | "comment" | "resolution"
}

export function IncidentManagement() {
  const [incidents, setIncidents] = useState<IncidentReport[]>([])
  const [filteredIncidents, setFilteredIncidents] = useState<IncidentReport[]>([])
  const [selectedIncident, setSelectedIncident] = useState<IncidentReport | null>(null)
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterSeverity, setFilterSeverity] = useState("all")
  const [isReportDialogOpen, setIsReportDialogOpen] = useState(false)

  // New incident form state
  const [newIncident, setNewIncident] = useState({
    type: "accident" as IncidentReport["type"],
    location: "",
    severity: "medium" as IncidentReport["severity"],
    description: "",
    reporterName: "",
    reporterPhone: "",
    estimatedDuration: "30",
    affectedLanes: 1,
  })

  useEffect(() => {
    const generateIncidents = (): IncidentReport[] => {
      const types: IncidentReport["type"][] = ["accident", "construction", "signal_failure", "road_closure", "weather"]
      const locations = [
        "Main St & 5th Ave",
        "Highway 101 N Mile 15",
        "Broadway & Oak St",
        "Central Plaza Intersection",
        "Industrial Blvd & Park Ave",
        "Downtown Core - 3rd Street",
        "University Avenue Bridge",
        "Shopping District Entrance",
      ]

      const incidents: IncidentReport[] = []

      for (let i = 0; i < 12; i++) {
        const reportedAt = new Date(Date.now() - Math.random() * 86400000 * 3) // Last 3 days
        const type = types[Math.floor(Math.random() * types.length)]

        incidents.push({
          id: `incident-${i}`,
          type,
          location: locations[Math.floor(Math.random() * locations.length)],
          coordinates: {
            lat: 37.7749 + (Math.random() - 0.5) * 0.1,
            lng: -122.4194 + (Math.random() - 0.5) * 0.1,
          },
          severity: Math.random() > 0.7 ? "high" : Math.random() > 0.4 ? "medium" : "low",
          status: Math.random() > 0.6 ? "resolved" : Math.random() > 0.3 ? "in_progress" : "reported",
          description: `${type.replace("_", " ")} reported with traffic impact`,
          reportedBy: `User ${i + 1}`,
          reportedAt,
          estimatedDuration: `${Math.floor(Math.random() * 120) + 15} min`,
          affectedLanes: Math.floor(Math.random() * 3) + 1,
          trafficImpact: Math.floor(Math.random() * 80) + 20,
          images: [],
          updates: [
            {
              id: `update-${i}-1`,
              message: "Incident reported and verified",
              timestamp: reportedAt,
              author: "System",
              type: "status_change",
            },
          ],
          assignedTo: Math.random() > 0.5 ? `Officer ${Math.floor(Math.random() * 5) + 1}` : undefined,
        })
      }

      return incidents.sort((a, b) => b.reportedAt.getTime() - a.reportedAt.getTime())
    }

    setIncidents(generateIncidents())
  }, [])

  useEffect(() => {
    let filtered = incidents

    if (filterStatus !== "all") {
      filtered = filtered.filter((incident) => incident.status === filterStatus)
    }

    if (filterSeverity !== "all") {
      filtered = filtered.filter((incident) => incident.severity === filterSeverity)
    }

    setFilteredIncidents(filtered)
  }, [incidents, filterStatus, filterSeverity])

  const handleSubmitReport = () => {
    const newReport: IncidentReport = {
      id: `incident-${Date.now()}`,
      type: newIncident.type,
      location: newIncident.location,
      coordinates: {
        lat: 37.7749 + (Math.random() - 0.5) * 0.1,
        lng: -122.4194 + (Math.random() - 0.5) * 0.1,
      },
      severity: newIncident.severity,
      status: "reported",
      description: newIncident.description,
      reportedBy: newIncident.reporterName,
      reportedAt: new Date(),
      estimatedDuration: `${newIncident.estimatedDuration} min`,
      affectedLanes: newIncident.affectedLanes,
      trafficImpact: Math.floor(Math.random() * 60) + 30,
      images: [],
      updates: [
        {
          id: `update-${Date.now()}`,
          message: "New incident reported",
          timestamp: new Date(),
          author: newIncident.reporterName,
          type: "status_change",
        },
      ],
    }

    setIncidents((prev) => [newReport, ...prev])
    setIsReportDialogOpen(false)
    setNewIncident({
      type: "accident",
      location: "",
      severity: "medium",
      description: "",
      reporterName: "",
      reporterPhone: "",
      estimatedDuration: "30",
      affectedLanes: 1,
    })
  }

  const handleStatusChange = (incidentId: string, newStatus: IncidentReport["status"]) => {
    setIncidents((prev) =>
      prev.map((incident) =>
        incident.id === incidentId
          ? {
              ...incident,
              status: newStatus,
              updates: [
                ...incident.updates,
                {
                  id: `update-${Date.now()}`,
                  message: `Status changed to ${newStatus.replace("_", " ")}`,
                  timestamp: new Date(),
                  author: "Traffic Controller",
                  type: "status_change",
                },
              ],
            }
          : incident,
      ),
    )
  }

  const getIncidentIcon = (type: IncidentReport["type"]) => {
    switch (type) {
      case "accident":
        return <Car className="w-4 h-4" />
      case "construction":
        return <Construction className="w-4 h-4" />
      case "signal_failure":
        return <Zap className="w-4 h-4" />
      case "road_closure":
        return <AlertTriangle className="w-4 h-4" />
      case "weather":
        return <AlertTriangle className="w-4 h-4" />
      case "other":
        return <AlertTriangle className="w-4 h-4" />
    }
  }

  const getSeverityBadge = (severity: IncidentReport["severity"]) => {
    switch (severity) {
      case "critical":
        return { variant: "destructive" as const, label: "Critical", color: "bg-red-600" }
      case "high":
        return { variant: "destructive" as const, label: "High", color: "bg-red-500" }
      case "medium":
        return { variant: "secondary" as const, label: "Medium", color: "bg-yellow-500" }
      case "low":
        return { variant: "default" as const, label: "Low", color: "bg-green-500" }
    }
  }

  const getStatusBadge = (status: IncidentReport["status"]) => {
    switch (status) {
      case "reported":
        return { variant: "secondary" as const, label: "Reported", icon: AlertTriangle }
      case "verified":
        return { variant: "default" as const, label: "Verified", icon: Eye }
      case "in_progress":
        return { variant: "default" as const, label: "In Progress", icon: Clock }
      case "resolved":
        return { variant: "default" as const, label: "Resolved", icon: CheckCircle }
      case "dismissed":
        return { variant: "outline" as const, label: "Dismissed", icon: XCircle }
    }
  }

  const formatIncidentType = (type: IncidentReport["type"]) => {
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  const activeIncidents = incidents.filter((i) => i.status !== "resolved" && i.status !== "dismissed").length
  const criticalIncidents = incidents.filter((i) => i.severity === "critical" || i.severity === "high").length

  return (
    <div className="space-y-6">
      {/* Header with Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Incidents</p>
                <p className="text-2xl font-bold">{activeIncidents}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-orange-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">High Priority</p>
                <p className="text-2xl font-bold text-red-600">{criticalIncidents}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Response</p>
                <p className="text-2xl font-bold text-green-600">8.5 min</p>
              </div>
              <Clock className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Resolution Rate</p>
                <p className="text-2xl font-bold text-blue-600">94%</p>
              </div>
              <CheckCircle className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="incidents" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="incidents">Incident Dashboard</TabsTrigger>
          <TabsTrigger value="report">Report Incident</TabsTrigger>
        </TabsList>

        <TabsContent value="incidents" className="space-y-4">
          {/* Filters and Controls */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Incident Management
                </CardTitle>
                <Dialog open={isReportDialogOpen} onOpenChange={setIsReportDialogOpen}>
                  <DialogTrigger asChild>
                    <Button className="flex items-center gap-2">
                      <Plus className="w-4 h-4" />
                      Report Incident
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Report New Incident</DialogTitle>
                    </DialogHeader>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Incident Type</Label>
                        <Select
                          value={newIncident.type}
                          onValueChange={(value: IncidentReport["type"]) =>
                            setNewIncident((prev) => ({ ...prev, type: value }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="accident">Accident</SelectItem>
                            <SelectItem value="construction">Construction</SelectItem>
                            <SelectItem value="signal_failure">Signal Failure</SelectItem>
                            <SelectItem value="road_closure">Road Closure</SelectItem>
                            <SelectItem value="weather">Weather</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Severity</Label>
                        <Select
                          value={newIncident.severity}
                          onValueChange={(value: IncidentReport["severity"]) =>
                            setNewIncident((prev) => ({ ...prev, severity: value }))
                          }
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Low</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="high">High</SelectItem>
                            <SelectItem value="critical">Critical</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label>Location</Label>
                        <Input
                          placeholder="Enter incident location"
                          value={newIncident.location}
                          onChange={(e) => setNewIncident((prev) => ({ ...prev, location: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Reporter Name</Label>
                        <Input
                          placeholder="Your name"
                          value={newIncident.reporterName}
                          onChange={(e) => setNewIncident((prev) => ({ ...prev, reporterName: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Phone Number</Label>
                        <Input
                          placeholder="Contact number"
                          value={newIncident.reporterPhone}
                          onChange={(e) => setNewIncident((prev) => ({ ...prev, reporterPhone: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2 md:col-span-2">
                        <Label>Description</Label>
                        <Textarea
                          placeholder="Describe the incident in detail"
                          value={newIncident.description}
                          onChange={(e) => setNewIncident((prev) => ({ ...prev, description: e.target.value }))}
                          rows={3}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Estimated Duration (minutes)</Label>
                        <Input
                          type="number"
                          value={newIncident.estimatedDuration}
                          onChange={(e) => setNewIncident((prev) => ({ ...prev, estimatedDuration: e.target.value }))}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label>Affected Lanes</Label>
                        <Input
                          type="number"
                          min="1"
                          max="6"
                          value={newIncident.affectedLanes}
                          onChange={(e) =>
                            setNewIncident((prev) => ({ ...prev, affectedLanes: Number.parseInt(e.target.value) || 1 }))
                          }
                        />
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 mt-6">
                      <Button variant="outline" onClick={() => setIsReportDialogOpen(false)}>
                        Cancel
                      </Button>
                      <Button
                        onClick={handleSubmitReport}
                        disabled={!newIncident.location || !newIncident.description || !newIncident.reporterName}
                        className="flex items-center gap-2"
                      >
                        <Send className="w-4 h-4" />
                        Submit Report
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Filter className="w-4 h-4" />
                  <Label>Filters:</Label>
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="reported">Reported</SelectItem>
                    <SelectItem value="verified">Verified</SelectItem>
                    <SelectItem value="in_progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Severity</SelectItem>
                    <SelectItem value="critical">Critical</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="low">Low</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Incidents List */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredIncidents.map((incident) => {
              const severityInfo = getSeverityBadge(incident.severity)
              const statusInfo = getStatusBadge(incident.status)
              const StatusIcon = statusInfo.icon

              return (
                <Card key={incident.id} className="cursor-pointer hover:shadow-md transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        {getIncidentIcon(incident.type)}
                        <h4 className="font-semibold">{formatIncidentType(incident.type)}</h4>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge {...severityInfo}>{severityInfo.label}</Badge>
                        <Badge {...statusInfo}>
                          <StatusIcon className="w-3 h-3 mr-1" />
                          {statusInfo.label}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{incident.location}</span>
                    </div>

                    <p className="text-sm">{incident.description}</p>

                    <div className="grid grid-cols-2 gap-4 text-xs">
                      <div>
                        <p className="text-muted-foreground">Reported by</p>
                        <p className="font-medium">{incident.reportedBy}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Duration</p>
                        <p className="font-medium">{incident.estimatedDuration}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Traffic Impact</p>
                        <div className="flex items-center gap-2">
                          <Progress value={incident.trafficImpact} className="flex-1 h-2" />
                          <span className="font-medium">{incident.trafficImpact}%</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Affected Lanes</p>
                        <p className="font-medium">{incident.affectedLanes}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t">
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Clock className="w-3 h-3" />
                        <span>{incident.reportedAt.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {incident.status === "reported" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleStatusChange(incident.id, "verified")}
                          >
                            Verify
                          </Button>
                        )}
                        {incident.status === "verified" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleStatusChange(incident.id, "in_progress")}
                          >
                            Start Work
                          </Button>
                        )}
                        {incident.status === "in_progress" && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleStatusChange(incident.id, "resolved")}
                          >
                            Resolve
                          </Button>
                        )}
                        <Button size="sm" variant="outline">
                          <MessageSquare className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="report" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Report Traffic Incident</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Help keep other drivers informed by reporting traffic incidents, accidents, and road conditions.
              </p>
              <Button onClick={() => setIsReportDialogOpen(true)} className="flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Report New Incident
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
