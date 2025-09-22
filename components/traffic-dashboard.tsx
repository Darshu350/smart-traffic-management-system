"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TrafficMap } from "@/components/traffic-map";
import { TrafficStats } from "@/components/traffic-stats";
import { IncidentList } from "@/components/incident-list";
import { SignalOptimization } from "@/components/signal-optimization";
import { CongestionPrediction } from "@/components/congestion-prediction";
import { RouteSuggestions } from "@/components/route-suggestions";
import { IncidentManagement } from "@/components/incident-management";
import { MapPin, Activity, Navigation, Settings } from "lucide-react";
import Link from "next/link";

export function TrafficDashboard() {
  // Initialize state with null to prevent hydration mismatch
  const [currentTime, setCurrentTime] = useState<Date | null>(null);

  useEffect(() => {
    // Set the initial time on the client side only
    setCurrentTime(new Date());

    // Set up a timer to update the time every second
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    // Clean up the timer when the component unmounts
    return () => clearInterval(timer);
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-lg">
                <Navigation className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-black font-[family-name:var(--font-montserrat)] text-foreground">
                  Smart Traffic Control
                </h1>
                <p className="text-sm text-muted-foreground">
                  Real-time traffic management system
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                {/* Use optional chaining to safely access date and time methods */}
                <p suppressHydrationWarning className="text-sm font-medium">
                  {currentTime?.toLocaleDateString()}
                </p>
                <p suppressHydrationWarning className="text-lg font-mono">
                  {currentTime?.toLocaleTimeString()}
                </p>
              </div>
              <Badge variant="secondary" className="flex items-center gap-1">
                <Activity className="w-3 h-3" />
                System Active
              </Badge>
              <Link href="/admin">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 bg-transparent"
                >
                  <Settings className="w-4 h-4" />
                  Admin
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard */}
      <main className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Traffic Map - Takes up most space */}
          <div className="lg:col-span-3">
            <Card className="h-[600px]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Real-Time Traffic Map
                </CardTitle>
              </CardHeader>
              <CardContent className="h-[520px]">
                <TrafficMap />
              </CardContent>
            </Card>
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            <TrafficStats />
            <IncidentList />
          </div>
        </div>

        {/* Bottom Section - Tabs for different features */}
        <div className="mt-6">
          <Tabs defaultValue="optimization" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="optimization">
                Signal Optimization
              </TabsTrigger>
              <TabsTrigger value="prediction">
                Congestion Prediction
              </TabsTrigger>
              <TabsTrigger value="routes">Route Suggestions</TabsTrigger>
              <TabsTrigger value="incidents">Incident Management</TabsTrigger>
            </TabsList>

            <TabsContent value="optimization" className="mt-6">
              <SignalOptimization />
            </TabsContent>

            <TabsContent value="prediction" className="mt-6">
              <CongestionPrediction />
            </TabsContent>

            <TabsContent value="routes" className="mt-6">
              <RouteSuggestions />
            </TabsContent>

            <TabsContent value="incidents" className="mt-6">
              <IncidentManagement />
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}
