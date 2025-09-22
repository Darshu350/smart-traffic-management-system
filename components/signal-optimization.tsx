"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Zap, TrendingUp, Clock, CheckCircle, AlertCircle, Play, Pause } from "lucide-react"

interface SignalData {
  id: string
  location: string
  currentTiming: number
  optimizedTiming: number
  efficiency: number
  status: "optimized" | "pending" | "manual"
  lastUpdated: Date
}

export function SignalOptimization() {
  const [signals, setSignals] = useState<SignalData[]>([])
  const [isOptimizing, setIsOptimizing] = useState(false)

  useEffect(() => {
    const generateSignalData = (): SignalData[] => {
      const locations = [
        "Main St & 1st Ave",
        "Broadway & Oak St",
        "Central Plaza",
        "Highway 101 & Park",
        "Industrial & 5th",
        "Downtown & Elm",
      ]

      return locations.map((location, index) => ({
        id: `signal-${index}`,
        location,
        currentTiming: Math.floor(Math.random() * 60) + 30,
        optimizedTiming: Math.floor(Math.random() * 50) + 25,
        efficiency: Math.floor(Math.random() * 30) + 70,
        status: Math.random() > 0.6 ? "optimized" : Math.random() > 0.3 ? "pending" : "manual",
        lastUpdated: new Date(Date.now() - Math.random() * 1800000), // Random time within last 30 minutes
      }))
    }

    setSignals(generateSignalData())
  }, [])

  const handleOptimizeAll = () => {
    setIsOptimizing(true)

    // Simulate optimization process
    setTimeout(() => {
      setSignals((prev) =>
        prev.map((signal) => ({
          ...signal,
          status: "optimized" as const,
          efficiency: Math.min(95, signal.efficiency + Math.floor(Math.random() * 15) + 5),
          lastUpdated: new Date(),
        })),
      )
      setIsOptimizing(false)
    }, 3000)
  }

  const getStatusBadge = (status: SignalData["status"]) => {
    switch (status) {
      case "optimized":
        return { variant: "default" as const, label: "Optimized", icon: CheckCircle }
      case "pending":
        return { variant: "secondary" as const, label: "Pending", icon: Clock }
      case "manual":
        return { variant: "outline" as const, label: "Manual", icon: AlertCircle }
    }
  }

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 85) return "text-green-600"
    if (efficiency >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const optimizedCount = signals.filter((s) => s.status === "optimized").length
  const avgEfficiency = signals.reduce((acc, s) => acc + s.efficiency, 0) / signals.length

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Optimized Signals</p>
                <p className="text-2xl font-bold">
                  {optimizedCount}/{signals.length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Avg Efficiency</p>
                <p className={`text-2xl font-bold ${getEfficiencyColor(avgEfficiency)}`}>
                  {Math.round(avgEfficiency)}%
                </p>
              </div>
              <TrendingUp className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Time Saved</p>
                <p className="text-2xl font-bold text-green-600">18%</p>
              </div>
              <Clock className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Signal List */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5" />
              Traffic Signal Control
            </CardTitle>
            <Button onClick={handleOptimizeAll} disabled={isOptimizing} className="flex items-center gap-2">
              {isOptimizing ? (
                <>
                  <Pause className="w-4 h-4" />
                  Optimizing...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Optimize All
                </>
              )}
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {signals.map((signal) => {
              const statusInfo = getStatusBadge(signal.status)
              const StatusIcon = statusInfo.icon

              return (
                <div key={signal.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <StatusIcon className="w-5 h-5" />
                      <div>
                        <h4 className="font-medium">{signal.location}</h4>
                        <p className="text-sm text-muted-foreground">
                          Last updated: {signal.lastUpdated.toLocaleTimeString()}
                        </p>
                      </div>
                    </div>
                    <Badge {...statusInfo}>{statusInfo.label}</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Current Timing</p>
                      <p className="font-semibold">{signal.currentTiming}s</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Optimized Timing</p>
                      <p className="font-semibold text-primary">{signal.optimizedTiming}s</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Efficiency</p>
                      <div className="flex items-center gap-2">
                        <Progress value={signal.efficiency} className="flex-1" />
                        <span className={`font-semibold ${getEfficiencyColor(signal.efficiency)}`}>
                          {signal.efficiency}%
                        </span>
                      </div>
                    </div>
                  </div>

                  {signal.status !== "optimized" && (
                    <div className="mt-3 pt-3 border-t">
                      <Button size="sm" variant="outline">
                        Apply Optimization
                      </Button>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
