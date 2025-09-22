"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Car, Construction, Zap, Clock, MapPin } from "lucide-react"

interface Incident {
  id: string
  type: "accident" | "construction" | "signal_failure" | "road_closure"
  location: string
  severity: "low" | "medium" | "high"
  duration: string
  description: string
  timestamp: Date
}

export function IncidentList() {
  const [incidents, setIncidents] = useState<Incident[]>([])

  useEffect(() => {
    const generateIncidents = (): Incident[] => {
      const types: Incident["type"][] = ["accident", "construction", "signal_failure", "road_closure"]
      const locations = [
        "Main St & 5th Ave",
        "Highway 101 N",
        "Broadway & Oak",
        "Central Plaza",
        "Industrial Blvd",
        "Park Avenue",
        "Downtown Core",
      ]

      const incidents: Incident[] = []

      for (let i = 0; i < Math.floor(Math.random() * 5) + 2; i++) {
        const timestamp = new Date(Date.now() - Math.random() * 3600000) // Random time within last hour
        incidents.push({
          id: `incident-${i}`,
          type: types[Math.floor(Math.random() * types.length)],
          location: locations[Math.floor(Math.random() * locations.length)],
          severity: Math.random() > 0.7 ? "high" : Math.random() > 0.4 ? "medium" : "low",
          duration: `${Math.floor(Math.random() * 45) + 5}m`,
          description: "Traffic disruption reported",
          timestamp,
        })
      }

      return incidents.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    }

    setIncidents(generateIncidents())

    const interval = setInterval(() => {
      setIncidents(generateIncidents())
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const getIncidentIcon = (type: Incident["type"]) => {
    switch (type) {
      case "accident":
        return <Car className="w-4 h-4" />
      case "construction":
        return <Construction className="w-4 h-4" />
      case "signal_failure":
        return <Zap className="w-4 h-4" />
      case "road_closure":
        return <AlertTriangle className="w-4 h-4" />
    }
  }

  const getSeverityBadge = (severity: Incident["severity"]) => {
    switch (severity) {
      case "high":
        return { variant: "destructive" as const, label: "High" }
      case "medium":
        return { variant: "secondary" as const, label: "Medium" }
      case "low":
        return { variant: "default" as const, label: "Low" }
    }
  }

  const formatIncidentType = (type: Incident["type"]) => {
    return type
      .split("_")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-lg flex items-center gap-2">
          <AlertTriangle className="w-5 h-5" />
          Active Incidents
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3 max-h-80 overflow-y-auto">
          {incidents.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-4">No active incidents</p>
          ) : (
            incidents.map((incident) => (
              <div key={incident.id} className="border rounded-lg p-3 space-y-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {getIncidentIcon(incident.type)}
                    <span className="font-medium text-sm">{formatIncidentType(incident.type)}</span>
                  </div>
                  <Badge {...getSeverityBadge(incident.severity)}>{getSeverityBadge(incident.severity).label}</Badge>
                </div>

                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="w-3 h-3" />
                  <span>{incident.location}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>{incident.duration} ago</span>
                  </div>
                  <Button size="sm" variant="outline" className="h-6 px-2 text-xs bg-transparent">
                    View
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {incidents.length > 0 && (
          <div className="pt-3 border-t mt-3">
            <Button variant="outline" size="sm" className="w-full bg-transparent">
              View All Incidents
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
