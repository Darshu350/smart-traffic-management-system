"use client"

import { useState, useEffect } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { MapPin, AlertTriangle, Car, Truck, RefreshCw, ZoomIn, ZoomOut } from "lucide-react"

interface TrafficData {
  id: string
  x: number
  y: number
  type: "light" | "heavy" | "incident" | "signal"
  status: "green" | "yellow" | "red"
  label: string
}

export function TrafficMap() {
  const [trafficData, setTrafficData] = useState<TrafficData[]>([])
  const [selectedPoint, setSelectedPoint] = useState<TrafficData | null>(null)
  const [zoom, setZoom] = useState(1)

  // Simulate real-time traffic data
  useEffect(() => {
    const generateTrafficData = (): TrafficData[] => {
      const data: TrafficData[] = []

      // Traffic signals
      for (let i = 0; i < 8; i++) {
        data.push({
          id: `signal-${i}`,
          x: Math.random() * 80 + 10,
          y: Math.random() * 70 + 15,
          type: "signal",
          status: Math.random() > 0.7 ? "red" : Math.random() > 0.4 ? "yellow" : "green",
          label: `Signal ${i + 1}`,
        })
      }

      // Traffic density points
      for (let i = 0; i < 15; i++) {
        data.push({
          id: `traffic-${i}`,
          x: Math.random() * 80 + 10,
          y: Math.random() * 70 + 15,
          type: Math.random() > 0.6 ? "heavy" : "light",
          status: Math.random() > 0.6 ? "red" : Math.random() > 0.3 ? "yellow" : "green",
          label: `Traffic Zone ${i + 1}`,
        })
      }

      // Incidents
      for (let i = 0; i < 3; i++) {
        data.push({
          id: `incident-${i}`,
          x: Math.random() * 80 + 10,
          y: Math.random() * 70 + 15,
          type: "incident",
          status: "red",
          label: `Incident ${i + 1}`,
        })
      }

      return data
    }

    setTrafficData(generateTrafficData())

    // Update data every 5 seconds
    const interval = setInterval(() => {
      setTrafficData(generateTrafficData())
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const getPointColor = (point: TrafficData) => {
    switch (point.status) {
      case "green":
        return "bg-green-500"
      case "yellow":
        return "bg-yellow-500"
      case "red":
        return "bg-red-500"
      default:
        return "bg-gray-500"
    }
  }

  const getPointIcon = (point: TrafficData) => {
    switch (point.type) {
      case "signal":
        return <div className="w-2 h-2 rounded-full bg-current" />
      case "heavy":
        return <Truck className="w-3 h-3" />
      case "light":
        return <Car className="w-3 h-3" />
      case "incident":
        return <AlertTriangle className="w-3 h-3" />
      default:
        return <MapPin className="w-3 h-3" />
    }
  }

  return (
    <div className="relative w-full h-full bg-muted rounded-lg overflow-hidden">
      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <Button size="sm" variant="outline" onClick={() => setZoom(Math.min(zoom + 0.2, 2))}>
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="outline" onClick={() => setZoom(Math.max(zoom - 0.2, 0.5))}>
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="outline">
          <RefreshCw className="w-4 h-4" />
        </Button>
      </div>

      {/* Legend */}
      <div className="absolute top-4 left-4 z-10 bg-card p-3 rounded-lg shadow-sm">
        <h4 className="font-semibold text-sm mb-2">Legend</h4>
        <div className="space-y-1 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-500 rounded-full" />
            <span>Normal Flow</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-yellow-500 rounded-full" />
            <span>Moderate Traffic</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-red-500 rounded-full" />
            <span>Heavy Congestion</span>
          </div>
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-3 h-3 text-red-500" />
            <span>Incidents</span>
          </div>
        </div>
      </div>

      {/* Map Grid Background */}
      <div className="absolute inset-0 opacity-20">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Traffic Data Points */}
      <div className="absolute inset-0 transition-transform duration-300" style={{ transform: `scale(${zoom})` }}>
        {trafficData.map((point) => (
          <div
            key={point.id}
            className={`absolute cursor-pointer transition-all duration-200 hover:scale-125 ${getPointColor(point)} rounded-full p-1 text-white shadow-lg`}
            style={{
              left: `${point.x}%`,
              top: `${point.y}%`,
              transform: "translate(-50%, -50%)",
            }}
            onClick={() => setSelectedPoint(point)}
          >
            {getPointIcon(point)}
          </div>
        ))}
      </div>

      {/* Selected Point Info */}
      {selectedPoint && (
        <div className="absolute bottom-4 left-4 bg-card p-4 rounded-lg shadow-lg max-w-xs">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-semibold">{selectedPoint.label}</h4>
            <Badge
              variant={
                selectedPoint.status === "red"
                  ? "destructive"
                  : selectedPoint.status === "yellow"
                    ? "secondary"
                    : "default"
              }
            >
              {selectedPoint.status.toUpperCase()}
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground capitalize">
            {selectedPoint.type}{" "}
            {selectedPoint.type === "signal" ? "Control" : selectedPoint.type === "incident" ? "Report" : "Density"}
          </p>
          <Button
            size="sm"
            variant="outline"
            className="mt-2 w-full bg-transparent"
            onClick={() => setSelectedPoint(null)}
          >
            Close
          </Button>
        </div>
      )}

      {/* Real-time indicator */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-card px-3 py-2 rounded-lg">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-xs font-medium">Live Data</span>
      </div>
    </div>
  )
}
