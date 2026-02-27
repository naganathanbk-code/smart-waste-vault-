
"use client";

import React from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MOCK_VAULTS } from "@/app/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Search, MapPin, Filter, Layers } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function MapPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-2xl font-headline font-bold tracking-tight">Vault Location Map</h1>
          </div>
        </header>

        <div className="p-6 space-y-6 flex flex-col h-[calc(100vh-64px)]">
          <div className="flex gap-4 items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search vaults by name or locality..." className="pl-10" />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="h-4 w-4" /> Filters
            </Button>
            <Button variant="outline" className="gap-2">
              <Layers className="h-4 w-4" /> Layers
            </Button>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-4 gap-6 min-h-0">
            {/* Map Interface Placeholder */}
            <Card className="lg:col-span-3 overflow-hidden bg-muted/30 relative border-2 border-dashed flex items-center justify-center">
              <div className="text-center space-y-4">
                <MapPin className="h-12 w-12 text-primary mx-auto opacity-20" />
                <p className="text-muted-foreground">Interactive GIS Map Engine Initialization...</p>
                <div className="flex gap-2 justify-center">
                  <Badge variant="secondary" className="bg-green-500/10 text-green-700">9.9195° N, 78.1194° E</Badge>
                  <Badge variant="secondary">Madurai Urban Grid</Badge>
                </div>
              </div>

              {/* Mock Map Markers for visual interest */}
              {MOCK_VAULTS.map((vault, i) => (
                <div 
                  key={vault.id}
                  className="absolute p-2 bg-white rounded-lg shadow-lg flex items-center gap-2 cursor-pointer hover:scale-105 transition-transform"
                  style={{
                    top: `${20 + (i * 12)}%`,
                    left: `${15 + (i * 10)}%`,
                  }}
                >
                  <div className={`w-3 h-3 rounded-full ${vault.status === 'critical' ? 'bg-destructive' : 'bg-primary'}`} />
                  <span className="text-xs font-semibold">{vault.name}</span>
                </div>
              ))}
            </Card>

            {/* Sidebar List */}
            <Card className="shadow-sm overflow-auto">
              <CardHeader className="sticky top-0 bg-card z-10">
                <CardTitle className="text-lg">Locality View</CardTitle>
                <CardDescription>Nearby underground units</CardDescription>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y">
                  {MOCK_VAULTS.map((vault) => (
                    <div key={vault.id} className="p-4 hover:bg-muted/50 transition-colors cursor-pointer space-y-2">
                      <div className="flex justify-between">
                        <h4 className="font-semibold text-sm">{vault.name}</h4>
                        <Badge variant={vault.status === 'critical' ? 'destructive' : 'outline'} className="text-[10px] h-5">
                          {vault.currentFillLevel}%
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        <span>{vault.location.lat.toFixed(4)}, {vault.location.lng.toFixed(4)}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`px-2 py-0.5 rounded-full capitalize ${vault.wasteType === 'wet' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                          {vault.wasteType} Waste
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
