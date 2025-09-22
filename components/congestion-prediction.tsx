"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts"
import { TrendingUp, Brain, Clock, MapPin, AlertTriangle, Calendar, Zap } from "lucide-react"

interface PredictionData {
  time: string
  hour: number
  predicted: number
  historical: number
  confidence: number
}

interface HotspotData {
  id: string
  location: string
  severity: "low" | "medium" | "high"
  probability: number
  peakTime: string
  duration: string
  factors: string[]
}

export function CongestionPrediction() {
  const [timeRange, setTimeRange] = useState("24h")
  const [selectedArea, setSelectedArea] = useState("downtown")
  const [predictionData, setPredictionData] = useState<PredictionData[]>([])
  const [hotspots, setHotspots] = useState<HotspotData[]>([])
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  useEffect(() => {
    const generatePredictionData = () => {
      const data: PredictionData[] = []
      const now = new Date()

      for (let i = 0; i < 24; i++) {
        const hour = (now.getHours() + i) % 24
        const time = new Date(now.getTime() + i * 3600000)

        // Simulate traffic patterns (higher during rush hours)
        let baseTraffic = 30
        if (hour >= 7 && hour <= 9)
          baseTraffic = 80 // Morning rush
        else if (hour >= 17 && hour <= 19)
          baseTraffic = 85 // Evening rush
        else if (hour >= 12 && hour <= 14)
          baseTraffic = 60 // Lunch time
        else if (hour >= 22 || hour <= 5) baseTraffic = 15 // Night time

        const predicted = Math.max(0, Math.min(100, baseTraffic + (Math.random() - 0.5) * 20))
        const historical = Math.max(0, Math.min(100, baseTraffic + (Math.random() - 0.5) * 15))

        data.push({
          time: time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          hour,
          predicted: Math.round(predicted),
          historical: Math.round(historical),
          confidence: Math.round(Math.random() * 20 + 75), // 75-95% confidence
        })
      }

      return data
    }

    const generateHotspots = (): HotspotData[] => {
      const locations = [
        "Downtown Core",
        "Highway 101 & Main St",
        "Central Business District",
        "University Avenue",
        "Shopping Mall Area",
        "Industrial District",
      ]

      const factors = [
        ["Rush hour traffic", "School zone"],
        ["Construction work", "Event traffic"],
        ["Weather conditions", "Accident prone"],
        ["Shopping traffic", "Restaurant district"],
        ["Delivery trucks", "Parking shortage"],
        ["Public transport hub", "Tourist area"],
      ]

      return locations.map((location, index) => ({
        id: `hotspot-${index}`,
        location,
        severity: Math.random() > 0.6 ? "high" : Math.random() > 0.3 ? "medium" : "low",
        probability: Math.round(Math.random() * 40 + 60), // 60-100%
        peakTime: `${Math.floor(Math.random() * 12) + 7}:${Math.random() > 0.5 ? "00" : "30"} ${Math.random() > 0.5 ? "AM" : "PM"}`,
        duration: `${Math.floor(Math.random() * 3) + 1}-${Math.floor(Math.random() * 2) + 2}h`,
        factors: factors[index] || ["Traffic buildup", "Peak hours"],
      }))
    }

    setPredictionData(generatePredictionData())
    setHotspots(generateHotspots())

    const interval = setInterval(() => {
      setPredictionData(generatePredictionData())
      setHotspots(generateHotspots())
    }, 30000) // Update every 30 seconds

    return () => clearInterval(interval)
  }, [timeRange, selectedArea])

  const handleRunAnalysis = () => {
    setIsAnalyzing(true)
    setTimeout(() => {
      setIsAnalyzing(false)
      // Refresh data after analysis
      setPredictionData((prev) =>
        prev.map((item) => ({
          ...item,
          confidence: Math.min(95, item.confidence + Math.floor(Math.random() * 10)),
        })),
      )
    }, 3000)
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "text-red-600"
      case "medium":
        return "text-yellow-600"
      case "low":
        return "text-green-600"
      default:
        return "text-gray-600"
    }
  }

  const getSeverityBadge = (severity: string) => {
    switch (severity) {
      case "high":
        return { variant: "destructive" as const, label: "High Risk" }
      case "medium":
        return { variant: "secondary" as const, label: "Medium Risk" }
      case "low":
        return { variant: "default" as const, label: "Low Risk" }
      default:
        return { variant: "outline" as const, label: "Unknown" }
    }
  }

  const avgConfidence = predictionData.reduce((acc, item) => acc + item.confidence, 0) / predictionData.length
  const highRiskHotspots = hotspots.filter((h) => h.severity === "high").length

  return (
    <div className="space-y-6">
      {/* Control Panel */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Brain className="w-5 h-5" />
              AI Congestion Prediction
            </CardTitle>
            <div className="flex items-center gap-3">
              <Select value={selectedArea} onValueChange={setSelectedArea}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="downtown">Downtown</SelectItem>
                  <SelectItem value="highway">Highway System</SelectItem>
                  <SelectItem value="residential">Residential</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                </SelectContent>
              </Select>
              <Select value={timeRange} onValueChange={setTimeRange}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="6h">6 Hours</SelectItem>
                  <SelectItem value="12h">12 Hours</SelectItem>
                  <SelectItem value="24h">24 Hours</SelectItem>
                  <SelectItem value="48h">48 Hours</SelectItem>
                </SelectContent>
              </Select>
              <Button onClick={handleRunAnalysis} disabled={isAnalyzing} className="flex items-center gap-2">
                {isAnalyzing ? (
                  <>
                    <Zap className="w-4 h-4 animate-pulse" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Brain className="w-4 h-4" />
                    Run Analysis
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Prediction Confidence</p>
              <p className="text-2xl font-bold text-primary">{Math.round(avgConfidence)}%</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">High Risk Areas</p>
              <p className="text-2xl font-bold text-red-600">{highRiskHotspots}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Data Points</p>
              <p className="text-2xl font-bold text-green-600">2.4M</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">Model Accuracy</p>
              <p className="text-2xl font-bold text-blue-600">94.2%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="forecast" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="forecast">Traffic Forecast</TabsTrigger>
          <TabsTrigger value="hotspots">Congestion Hotspots</TabsTrigger>
          <TabsTrigger value="patterns">Historical Patterns</TabsTrigger>
        </TabsList>

        <TabsContent value="forecast" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                24-Hour Traffic Prediction
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={predictionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip
                      formatter={(value: number, name: string) => [
                        `${value}%`,
                        name === "predicted" ? "Predicted Traffic" : "Historical Average",
                      ]}
                    />
                    <Area
                      type="monotone"
                      dataKey="historical"
                      stackId="1"
                      stroke="#94a3b8"
                      fill="#94a3b8"
                      fillOpacity={0.3}
                    />
                    <Area
                      type="monotone"
                      dataKey="predicted"
                      stackId="2"
                      stroke="hsl(var(--primary))"
                      fill="hsl(var(--primary))"
                      fillOpacity={0.6}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Prediction Confidence</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-60">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={predictionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis domain={[70, 100]} />
                    <Tooltip formatter={(value: number) => [`${value}%`, "Confidence"]} />
                    <Bar dataKey="confidence" fill="hsl(var(--secondary))" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hotspots" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {hotspots.map((hotspot) => {
              const severityInfo = getSeverityBadge(hotspot.severity)

              return (
                <Card key={hotspot.id}>
                  <CardHeader className="pb-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <h4 className="font-semibold">{hotspot.location}</h4>
                      </div>
                      <Badge {...severityInfo}>{severityInfo.label}</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">Congestion Probability</span>
                      <div className="flex items-center gap-2">
                        <Progress value={hotspot.probability} className="w-20" />
                        <span className={`font-semibold ${getSeverityColor(hotspot.severity)}`}>
                          {hotspot.probability}%
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Peak Time</p>
                        <p className="font-medium flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {hotspot.peakTime}
                        </p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Duration</p>
                        <p className="font-medium">{hotspot.duration}</p>
                      </div>
                    </div>

                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Contributing Factors</p>
                      <div className="flex flex-wrap gap-1">
                        {hotspot.factors.map((factor, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {factor}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="patterns" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Weekly Traffic Patterns
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={predictionData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Line type="monotone" dataKey="historical" stroke="#94a3b8" strokeWidth={2} name="This Week" />
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Last Week"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Peak Hour Accuracy</p>
                    <p className="text-2xl font-bold text-green-600">96.8%</p>
                  </div>
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Pattern Recognition</p>
                    <p className="text-2xl font-bold text-blue-600">92.4%</p>
                  </div>
                  <Brain className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Early Warnings</p>
                    <p className="text-2xl font-bold text-orange-600">15 min</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-orange-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
