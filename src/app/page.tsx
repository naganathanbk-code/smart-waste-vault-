"use client";

import React from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { MOCK_VAULTS } from "@/app/lib/mock-data";
import { AlertCircle, Droplets, Trash2, CheckCircle2, MoreVertical, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const criticalCount = MOCK_VAULTS.filter(v => v.status === 'critical').length;
  const moderateCount = MOCK_VAULTS.filter(v => v.status === 'moderate').length;

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-background">
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-2xl font-headline font-bold tracking-tight">System Overview</h1>
          </div>
          <div className="flex items-center gap-4">
            <Badge variant="outline" className="px-3 py-1 flex gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              Live Monitoring
            </Badge>
          </div>
        </header>

        <div className="p-6 space-y-6">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active Vaults</p>
                    <p className="text-3xl font-headline font-bold">{MOCK_VAULTS.length}</p>
                  </div>
                  <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    <Trash2 className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Critical Status</p>
                    <p className="text-3xl font-headline font-bold text-destructive">{criticalCount}</p>
                  </div>
                  <div className="p-2 bg-destructive/10 text-destructive rounded-lg">
                    <AlertCircle className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Moderate Levels</p>
                    <p className="text-3xl font-headline font-bold text-accent">{moderateCount}</p>
                  </div>
                  <div className="p-2 bg-accent/10 text-accent rounded-lg">
                    <Droplets className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Avg. Fill Rate</p>
                    <p className="text-3xl font-headline font-bold">54.2%</p>
                  </div>
                  <div className="p-2 bg-green-100 text-green-600 rounded-lg">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Vault Status List */}
            <Card className="lg:col-span-2 shadow-sm">
              <CardHeader className="flex flex-row items-center justify-between space-y-0">
                <div>
                  <CardTitle className="text-xl">Waste Vault Live Status</CardTitle>
                  <CardDescription>Real-time fill levels from ultrasonic sensors</CardDescription>
                </div>
                <Button variant="outline" size="sm">View All</Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {MOCK_VAULTS.map((vault) => (
                    <div key={vault.id} className="space-y-2">
                      <div className="flex justify-between items-end">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-full ${vault.wasteType === 'wet' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                            {vault.wasteType === 'wet' ? '🌱' : '📦'}
                          </div>
                          <div>
                            <p className="font-medium">{vault.name}</p>
                            <p className="text-xs text-muted-foreground">Type: <span className="capitalize">{vault.wasteType} Waste</span></p>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge 
                            variant={vault.status === 'critical' ? 'destructive' : (vault.status === 'moderate' ? 'secondary' : 'outline')}
                            className="mb-1"
                          >
                            {vault.currentFillLevel}% Fill
                          </Badge>
                        </div>
                      </div>
                      <Progress 
                        value={vault.currentFillLevel} 
                        className={`h-2 ${
                          vault.currentFillLevel > 80 ? 'bg-destructive/20' : 
                          vault.currentFillLevel > 50 ? 'bg-accent/20' : ''
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Alerts */}
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-xl">Active Alerts</CardTitle>
                <CardDescription>System generated notifications</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {MOCK_VAULTS.filter(v => v.status === 'critical').map(v => (
                    <div key={v.id} className="p-4 flex gap-4 bg-destructive/5 items-start">
                      <div className="mt-1">
                        <AlertCircle className="h-5 w-5 text-destructive" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-destructive">Capacity Alert</p>
                        <p className="text-sm font-medium">{v.name} has reached critical fill level ({v.currentFillLevel}%).</p>
                        <p className="text-xs text-muted-foreground mt-1">2 mins ago</p>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                  <div className="p-4 flex gap-4 items-start">
                    <div className="mt-1">
                      <Bell className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-semibold">Maintenance Schedule</p>
                      <p className="text-sm text-muted-foreground">Sensor calibration scheduled for East Sector tomorrow.</p>
                      <p className="text-xs text-muted-foreground mt-1">1 hour ago</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
