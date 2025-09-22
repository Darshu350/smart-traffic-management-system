"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Progress } from "@/components/ui/progress"
import {
  Navigation,
  MapPin,
  Clock,
  Fuel,
  TrendingUp,
  AlertTriangle,
  Route,
  Car,
  Truck,
  Bike,
  Search,
  RefreshCw,
  CheckCircle,
  Info,
  Zap,
  Construction,
  Shield,
  Target,
  Gauge,
  Wifi,
  WifiOff,
} from "lucide-react"

interface RouteOption {
  id: string
  name: string
  type: string
  distance: string
  duration: string
  trafficLevel: "low" | "medium" | "high"
  fuelCost: string
  tollCost: string
  congestionSavings: string
  waypoints: string[]
  advantages: string[]
  considerations: string[]
  warnings: string[]
  incidents: Array<{
    type: string
    location: string
    severity: string
    impact: string
  }>
  confidence: number
}

interface PopularRoute {
  id: string
  from: string
  to: string
  usage: number
  avgTime: string
  status: "optimal" | "congested" | "blocked"
}

interface GeocodeResult {
  display_name: string
  lat: number
  lon: number
  place_id: string
}

export function RouteSuggestions() {
  const [origin, setOrigin] = useState("")
  const [destination, setDestination] = useState("")
  const [vehicleType, setVehicleType] = useState("car")
  const [routeOptions, setRouteOptions] = useState<RouteOption[]>([])
  const [popularRoutes, setPopularRoutes] = useState<PopularRoute[]>([])
  const [isCalculating, setIsCalculating] = useState(false)
  const [selectedRoute, setSelectedRoute] = useState<string | null>(null)
  const [originSuggestions, setOriginSuggestions] = useState<GeocodeResult[]>([])
  const [destinationSuggestions, setDestinationSuggestions] = useState<GeocodeResult[]>([])
  const [showOriginSuggestions, setShowOriginSuggestions] = useState(false)
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false)
  const [selectedOrigin, setSelectedOrigin] = useState<GeocodeResult | null>(null)
  const [selectedDestination, setSelectedDestination] = useState<GeocodeResult | null>(null)
  const [isUsingRealData, setIsUsingRealData] = useState<boolean | null>(null)
  const [apiMessage, setApiMessage] = useState<string>("")

  useEffect(() => {
    const generatePopularRoutes = (): PopularRoute[] => {
      const routes = [
        { from: "Downtown", to: "Airport", avgTime: "25 min" },
        { from: "University", to: "Mall", avgTime: "18 min" },
        { from: "Industrial District", to: "Port", avgTime: "32 min" },
        { from: "Residential Area", to: "Business District", avgTime: "22 min" },
        { from: "Hospital", to: "Train Station", avgTime: "15 min" },
      ]

      return routes.map((route, index) => ({
        id: `popular-${index}`,
        from: route.from,
        to: route.to,
        usage: Math.floor(Math.random() * 500) + 100,
        avgTime: route.avgTime,
        status: Math.random() > 0.7 ? "blocked" : Math.random() > 0.4 ? "congested" : "optimal",
      }))
    }

    setPopularRoutes(generatePopularRoutes())

    const interval = setInterval(() => {
      setPopularRoutes(generatePopularRoutes())
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  const geocodeAddress = async (query: string): Promise<GeocodeResult[]> => {
    if (query.length < 3) return []

    try {
      const response = await fetch(`/api/geocode?q=${encodeURIComponent(query)}`)
      const data = await response.json()
      return data.results || []
    } catch (error) {
      console.error("[v0] Geocoding error:", error)
      return []
    }
  }

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (origin && !selectedOrigin) {
        const suggestions = await geocodeAddress(origin)
        setOriginSuggestions(suggestions)
        setShowOriginSuggestions(suggestions.length > 0)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [origin, selectedOrigin])

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (destination && !selectedDestination) {
        const suggestions = await geocodeAddress(destination)
        setDestinationSuggestions(suggestions)
        setShowDestinationSuggestions(suggestions.length > 0)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [destination, selectedDestination])

  const calculateRoutes = async () => {
    if (!selectedOrigin || !selectedDestination) {
      console.log("[v0] Missing origin or destination coordinates")
      return
    }

    setIsCalculating(true)
    setIsUsingRealData(null)
    setApiMessage("")
    console.log("[v0] Calculating routes from API...")

    try {
      const response = await fetch("/api/routes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start: { lat: selectedOrigin.lat, lon: selectedOrigin.lon },
          end: { lat: selectedDestination.lat, lon: selectedDestination.lon },
          profile: vehicleType === "bike" ? "cycling-regular" : "driving-car",
        }),
      })

      const data = await response.json()

      if (data.routes) {
        setRouteOptions(data.routes)
        console.log("[v0] Routes calculated successfully:", data.routes.length, "routes")

        if (data.real) {
          setIsUsingRealData(true)
          setApiMessage("Routes calculated using real OpenRouteService data")
          console.log("[v0] Using real OpenRouteService data")
        } else if (data.fallback) {
          setIsUsingRealData(false)
          setApiMessage(data.message || "Using enhanced mock data - configure OPENROUTESERVICE_API_KEY for real routes")
          console.log("[v0] Using fallback mock data due to API limitations")
        } else {
          setIsUsingRealData(false)
          setApiMessage("Using mock data")
        }
      } else {
        console.error("[v0] No routes returned from API")
        setIsUsingRealData(false)
        setApiMessage("Failed to calculate routes")
      }
    } catch (error) {
      console.error("[v0] Route calculation failed:", error)
      setRouteOptions([])
      setIsUsingRealData(false)
      setApiMessage("Route calculation failed - check your connection")
    } finally {
      setIsCalculating(false)
    }
  }

  const getTrafficColor = (level: string) => {
    switch (level) {
      case "low":
        return "text-green-600"
      case "medium":
        return "text-yellow-600"
      case "high":
        return "text-red-600"
      default:
        return "text-gray-600"
    }
  }

  const getTrafficBadge = (level: string) => {
    switch (level) {
      case "low":
        return { variant: "default" as const, label: "Light Traffic" }
      case "medium":
        return { variant: "secondary" as const, label: "Moderate Traffic" }
      case "high":
        return { variant: "destructive" as const, label: "Heavy Traffic" }
      default:
        return { variant: "outline" as const, label: "Unknown" }
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "optimal":
        return { variant: "default" as const, label: "Optimal", color: "text-green-600" }
      case "congested":
        return { variant: "secondary" as const, label: "Congested", color: "text-yellow-600" }
      case "blocked":
        return { variant: "destructive" as const, label: "Blocked", color: "text-red-600" }
      default:
        return { variant: "outline" as const, label: "Unknown", color: "text-gray-600" }
    }
  }

  const getVehicleIcon = (type: string) => {
    switch (type) {
      case "car":
        return <Car className="w-4 h-4" />
      case "truck":
        return <Truck className="w-4 h-4" />
      case "bike":
        return <Bike className="w-4 h-4" />
      default:
        return <Car className="w-4 h-4" />
    }
  }

  const getRouteTypeBadge = (type: string) => {
    switch (type) {
      case "fastest":
        return {
          variant: "default" as const,
          label: "Primary",
          icon: <Target className="w-3 h-3" />,
          color: "text-blue-600",
        }
      case "alternative":
        return {
          variant: "secondary" as const,
          label: "Alternate",
          icon: <Route className="w-3 h-3" />,
          color: "text-green-600",
        }
      case "shortest":
        return {
          variant: "outline" as const,
          label: "Quick",
          icon: <Gauge className="w-3 h-3" />,
          color: "text-purple-600",
        }
      default:
        return {
          variant: "outline" as const,
          label: "Route",
          icon: <Route className="w-3 h-3" />,
          color: "text-gray-600",
        }
    }
  }

  const getIncidentIcon = (type: string) => {
    switch (type) {
      case "accident":
        return <Car className="w-3 h-3 text-red-500" />
      case "construction":
        return <Construction className="w-3 h-3 text-yellow-500" />
      case "signal_failure":
        return <Zap className="w-3 h-3 text-orange-500" />
      case "road_closure":
        return <AlertTriangle className="w-3 h-3 text-red-500" />
      default:
        return <AlertTriangle className="w-3 h-3 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      {/* Route Calculator */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Navigation className="w-5 h-5" />
            Route Calculator
            {isUsingRealData !== null && (
              <div className="flex items-center gap-2 ml-auto">
                {isUsingRealData ? (
                  <Badge variant="default" className="text-xs">
                    <Wifi className="w-3 h-3 mr-1" />
                    Real Data
                  </Badge>
                ) : (
                  <Badge variant="secondary" className="text-xs">
                    <WifiOff className="w-3 h-3 mr-1" />
                    Mock Data
                  </Badge>
                )}
              </div>
            )}
          </CardTitle>
          {apiMessage && (
            <p className={`text-sm ${isUsingRealData ? "text-green-600" : "text-yellow-600"}`}>{apiMessage}</p>
          )}
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-2 relative">
              <Label htmlFor="origin">From</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  id="origin"
                  placeholder="Enter origin address"
                  value={origin}
                  onChange={(e) => {
                    setOrigin(e.target.value)
                    setSelectedOrigin(null)
                    setShowOriginSuggestions(false)
                  }}
                  onFocus={() => setShowOriginSuggestions(originSuggestions.length > 0)}
                  className="pl-10"
                />
              </div>
              {showOriginSuggestions && originSuggestions.length > 0 && (
                <div className="absolute z-10 w-full bg-background border rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {originSuggestions.map((suggestion) => (
                    <div
                      key={suggestion.place_id}
                      className="p-2 hover:bg-muted cursor-pointer text-sm"
                      onClick={() => {
                        setOrigin(suggestion.display_name)
                        setSelectedOrigin(suggestion)
                        setShowOriginSuggestions(false)
                      }}
                    >
                      {suggestion.display_name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2 relative">
              <Label htmlFor="destination">To</Label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                <Input
                  id="destination"
                  placeholder="Enter destination address"
                  value={destination}
                  onChange={(e) => {
                    setDestination(e.target.value)
                    setSelectedDestination(null)
                    setShowDestinationSuggestions(false)
                  }}
                  onFocus={() => setShowDestinationSuggestions(destinationSuggestions.length > 0)}
                  className="pl-10"
                />
              </div>
              {showDestinationSuggestions && destinationSuggestions.length > 0 && (
                <div className="absolute z-10 w-full bg-background border rounded-md shadow-lg max-h-60 overflow-y-auto">
                  {destinationSuggestions.map((suggestion) => (
                    <div
                      key={suggestion.place_id}
                      className="p-2 hover:bg-muted cursor-pointer text-sm"
                      onClick={() => {
                        setDestination(suggestion.display_name)
                        setSelectedDestination(suggestion)
                        setShowDestinationSuggestions(false)
                      }}
                    >
                      {suggestion.display_name}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label>Vehicle Type</Label>
              <Select value={vehicleType} onValueChange={setVehicleType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="car">
                    <div className="flex items-center gap-2">
                      <Car className="w-4 h-4" />
                      Car
                    </div>
                  </SelectItem>
                  <SelectItem value="truck">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4" />
                      Truck
                    </div>
                  </SelectItem>
                  <SelectItem value="bike">
                    <div className="flex items-center gap-2">
                      <Bike className="w-4 h-4" />
                      Bike
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-end">
              <Button
                onClick={calculateRoutes}
                disabled={isCalculating || !selectedOrigin || !selectedDestination}
                className="w-full flex items-center gap-2"
              >
                {isCalculating ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    Calculating...
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    Find Routes
                  </>
                )}
              </Button>
            </div>
          </div>
          {selectedOrigin && selectedDestination && (
            <div className="text-sm text-muted-foreground">
              Route from {selectedOrigin.display_name.split(",")[0]} to {selectedDestination.display_name.split(",")[0]}
            </div>
          )}
        </CardContent>
      </Card>

      <Tabs defaultValue="suggestions" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="suggestions">Route Suggestions</TabsTrigger>
          <TabsTrigger value="popular">Popular Routes</TabsTrigger>
        </TabsList>

        <TabsContent value="suggestions" className="space-y-4">
          {routeOptions.length === 0 ? (
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Route className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">Enter origin and destination to get route suggestions</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Configure OPENROUTESERVICE_API_KEY environment variable for real route data
                  </p>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
              {routeOptions.map((route) => {
                const trafficInfo = getTrafficBadge(route.trafficLevel)
                const routeTypeInfo = getRouteTypeBadge(route.type)
                const isSelected = selectedRoute === route.id

                return (
                  <Card
                    key={route.id}
                    className={`cursor-pointer transition-all ${isSelected ? "ring-2 ring-primary" : ""}`}
                    onClick={() => setSelectedRoute(route.id)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <CardTitle className="text-lg">{route.name}</CardTitle>
                          {routeTypeInfo.icon}
                          {isUsingRealData ? (
                            <Wifi className="w-3 h-3 text-green-600" title="Real route data" />
                          ) : (
                            <WifiOff className="w-3 h-3 text-yellow-600" title="Mock route data" />
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge {...routeTypeInfo} className={routeTypeInfo.color}>
                            {routeTypeInfo.label}
                          </Badge>
                          <Badge {...trafficInfo}>{trafficInfo.label}</Badge>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Shield className="w-3 h-3" />
                        <span>Confidence: {route.confidence}%</span>
                        <Progress value={route.confidence} className="w-16 h-1" />
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <Route className="w-4 h-4 text-muted-foreground" />
                          <span>{route.distance}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock className="w-4 h-4 text-muted-foreground" />
                          <span>{route.duration}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Fuel className="w-4 h-4 text-muted-foreground" />
                          <span>{route.fuelCost}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-muted-foreground" />
                          <span className={route.congestionSavings.includes("-") ? "text-red-600" : "text-green-600"}>
                            {route.congestionSavings}
                          </span>
                        </div>
                      </div>
                      {route.incidents && route.incidents.length > 0 && (
                        <div className="border-l-4 border-yellow-500 pl-3 py-2 bg-yellow-50 dark:bg-yellow-950/20">
                          <p className="text-sm font-medium mb-2 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-yellow-600" />
                            Active Incidents on Route
                          </p>
                          <div className="space-y-1">
                            {route.incidents.map((incident, index) => (
                              <div key={index} className="flex items-center gap-2 text-xs">
                                {getIncidentIcon(incident.type)}
                                <span className="text-muted-foreground">
                                  {incident.location} - {incident.impact}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                      <div>
                        <p className="text-sm font-medium mb-2">Route</p>
                        <div className="flex flex-wrap gap-1">
                          {route.waypoints.map((waypoint, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {waypoint}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div>
                        <p className="text-sm font-medium mb-2 flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-green-600" />
                          Advantages
                        </p>
                        <ul className="text-xs text-muted-foreground space-y-1">
                          {route.advantages.map((advantage, index) => (
                            <li key={index} className="flex items-center gap-1">
                              <div className="w-1 h-1 bg-green-500 rounded-full" />
                              {advantage}
                            </li>
                          ))}
                        </ul>
                      </div>
                      {route.considerations && route.considerations.length > 0 && (
                        <div>
                          <p className="text-sm font-medium mb-2 flex items-center gap-1">
                            <Info className="w-3 h-3 text-blue-600" />
                            Considerations
                          </p>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            {route.considerations.map((consideration, index) => (
                              <li key={index} className="flex items-center gap-1">
                                <div className="w-1 h-1 bg-blue-500 rounded-full" />
                                {consideration}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {route.warnings.length > 0 && (
                        <div>
                          <p className="text-sm font-medium mb-2 flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3 text-yellow-600" />
                            Warnings
                          </p>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            {route.warnings.map((warning, index) => (
                              <li key={index} className="flex items-center gap-1">
                                <div className="w-1 h-1 bg-yellow-500 rounded-full" />
                                {warning}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <Button
                        size="sm"
                        variant={isSelected ? "default" : "outline"}
                        className="w-full"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedRoute(route.id)
                        }}
                      >
                        {isSelected ? "Selected Route" : "Select Route"}
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </TabsContent>

        <TabsContent value="popular" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Most Used Routes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {popularRoutes.map((route) => {
                  const statusInfo = getStatusBadge(route.status)

                  return (
                    <div key={route.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          {getVehicleIcon("car")}
                          <div>
                            <p className="font-medium">
                              {route.from} → {route.to}
                            </p>
                            <p className="text-sm text-muted-foreground">
                              {route.usage} daily users • Avg: {route.avgTime}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <Progress value={(route.usage / 500) * 100} className="w-20 mb-1" />
                          <p className="text-xs text-muted-foreground">Usage</p>
                        </div>
                        <Badge {...statusInfo} className={statusInfo.color}>
                          {statusInfo.label}
                        </Badge>
                        <Button size="sm" variant="outline">
                          Use Route
                        </Button>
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
                    <p className="text-sm text-muted-foreground">Routes Analyzed</p>
                    <p className="text-2xl font-bold">1,247</p>
                  </div>
                  <Route className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Avg Time Saved</p>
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
                    <p className="text-sm text-muted-foreground">Fuel Savings</p>
                    <p className="text-2xl font-bold text-blue-600">12%</p>
                  </div>
                  <Fuel className="w-8 h-8 text-blue-600" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
