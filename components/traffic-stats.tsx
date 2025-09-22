"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Clock, AlertTriangle, Car, Activity } from "lucide-react"

interface TrafficMetrics {
  avgSpeed: number
  congestionLevel: number
  activeIncidents: number
  signalsOptimized: number
  flowEfficiency: number
  trend: "up" | "down" | "stable"
}

export function TrafficStats() {
  const [metrics, setMetrics] = useState<TrafficMetrics>({
    avgSpeed: 45,
    congestionLevel: 32,
    activeIncidents: 3,
    signalsOptimized: 12,
    flowEfficiency: 78,
    trend: "up",
  })

  useEffect(() => {
    const updateMetrics = () => {
      setMetrics((prev) => ({
        avgSpeed: Math.max(20, Math.min(60, prev.avgSpeed + (Math.random() - 0.5) * 4)),
        congestionLevel: Math.max(0, Math.min(100, prev.congestionLevel + (Math.random() - 0.5) * 8)),
        activeIncidents: Math.max(0, Math.min(10, prev.activeIncidents + Math.floor((Math.random() - 0.7) * 2))),
        signalsOptimized: Math.max(0, Math.min(20, prev.signalsOptimized + Math.floor((Math.random() - 0.5) * 2))),
        flowEfficiency: Math.max(50, Math.min(95, prev.flowEfficiency + (Math.random() - 0.5) * 3)),
        trend: Math.random() > 0.6 ? "up" : Math.random() > 0.3 ? "down" : "stable",
      }))
    }

    const interval = setInterval(updateMetrics, 3000)
    return () => clearInterval(interval)
  }, [])

  const getCongestionColor = (level: number) => {
    if (level < 30) return "text-green-600"
    if (level < 60) return "text-yellow-600"
    return "text-red-600"
  }

  const getCongestionBadge = (level: number) => {
    if (level < 30) return { variant: "default" as const, label: "Low" }
    if (level < 60) return { variant: "secondary" as const, label: "Moderate" }
    return { variant: "destructive" as const, label: "High" }
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <Activity className="w-5 h-5" />
            Live Metrics
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Average Speed */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Avg Speed</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-semibold">{Math.round(metrics.avgSpeed)} mph</span>
              {metrics.trend === "up" ? (
                <TrendingUp className="w-3 h-3 text-green-600" />
              ) : metrics.trend === "down" ? (
                <TrendingDown className="w-3 h-3 text-red-600" />
              ) : null}
            </div>
          </div>

          {/* Congestion Level */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Congestion</span>
            </div>
            <div className="flex items-center gap-2">
              <span className={`font-semibold ${getCongestionColor(metrics.congestionLevel)}`}>
                {Math.round(metrics.congestionLevel)}%
              </span>
              <Badge {...getCongestionBadge(metrics.congestionLevel)}>
                {getCongestionBadge(metrics.congestionLevel).label}
              </Badge>
            </div>
          </div>

          {/* Flow Efficiency */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">Flow Efficiency</span>
            </div>
            <span className="font-semibold text-green-600">{Math.round(metrics.flowEfficiency)}%</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            System Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-sm">Active Incidents</span>
            <Badge
              variant={
                metrics.activeIncidents > 5 ? "destructive" : metrics.activeIncidents > 2 ? "secondary" : "default"
              }
            >
              {metrics.activeIncidents}
            </Badge>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm">Signals Optimized</span>
            <Badge variant="default">{metrics.signalsOptimized}/20</Badge>
          </div>

          <div className="pt-2 border-t">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Last Updated</span>
              <span>{new Date().toLocaleTimeString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
