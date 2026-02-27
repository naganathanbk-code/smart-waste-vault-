
"use client";

import React, { useState } from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BrainCircuit, Sparkles, MapPin, Calendar, Clock, Loader2, Info } from "lucide-react";
import { MOCK_VAULTS } from "@/app/lib/mock-data";
import { predictiveCollectionScheduling, type PredictiveCollectionSchedulingOutput } from "@/ai/flows/predictive-collection-scheduling";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

export default function PredictivePage() {
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<PredictiveCollectionSchedulingOutput | null>(null);
  const { toast } = useToast();

  const handlePredict = async () => {
    setLoading(true);
    try {
      const result = await predictiveCollectionScheduling({
        currentDate: new Date().toISOString().split('T')[0],
        vaults: MOCK_VAULTS.map(v => ({
          id: v.id,
          location: v.location,
          currentFillLevel: v.currentFillLevel,
          wasteType: v.wasteType,
        })),
        historicalCollectionSummaries: "Meenakshi Temple area fills up by 90% every 24 hours due to high tourist footfall. Park areas fill slowly, mostly dry waste. Mattuthavani Bus Stand sees peaks during morning and evening transit hours.",
        averageDailyWasteGeneration: "Wet waste generate 15% fill per day on average. Dry waste 8% per day. Weekends see a 25% increase in wet waste generation near temple zones.",
      });
      setSuggestion(result);
      toast({
        title: "Optimization Complete",
        description: "AI has generated a new collection route based on current fill levels.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate predictive schedule. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-2xl font-headline font-bold tracking-tight">Predictive Route Tool</h1>
          </div>
        </header>

        <div className="p-6 max-w-5xl mx-auto space-y-6">
          <div className="bg-primary/5 rounded-xl border border-primary/20 p-8 text-center space-y-4">
            <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto text-primary">
              <BrainCircuit className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-headline font-bold">Optimize Your Collection Routes</h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Our GenAI engine analyzes real-time fill levels, traffic patterns, and historical waste generation to suggest the most fuel-efficient and timely collection schedule.
            </p>
            <Button size="lg" onClick={handlePredict} disabled={loading} className="gap-2">
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
              {loading ? "Analyzing Data..." : "Run AI Optimization"}
            </Button>
          </div>

          {suggestion && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Optimized Collection Route
                  </CardTitle>
                  <CardDescription>Order of collection for maximum efficiency</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="relative pl-8 border-l-2 border-primary/20 space-y-6">
                    {suggestion.optimizedRoute.map((vaultId, index) => {
                      const vault = MOCK_VAULTS.find(v => v.id === vaultId);
                      return (
                        <div key={vaultId} className="relative">
                          <div className="absolute -left-[41px] top-1 bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold">
                            {index + 1}
                          </div>
                          <div className="bg-muted/30 p-3 rounded-lg border">
                            <p className="font-semibold text-sm">{vault?.name || `Vault ${vaultId}`}</p>
                            <div className="flex gap-2 mt-1">
                              <Badge variant="outline" className="text-[10px]">
                                {vault?.wasteType === 'wet' ? 'Wet Waste' : 'Dry Waste'}
                              </Badge>
                              <Badge variant="secondary" className="text-[10px]">
                                Est. {suggestion.scheduledCollections.find(s => s.vaultId === vaultId)?.estimatedFillLevelAtCollection}% fill
                              </Badge>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 pt-6">
                  <div className="flex gap-2 items-start text-xs text-muted-foreground">
                    <Info className="h-4 w-4 mt-0.5" />
                    <p>{suggestion.efficiencyImprovements}</p>
                  </div>
                </CardFooter>
              </Card>

              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-primary" />
                      Scheduled Pickup Times
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {suggestion.scheduledCollections.map((schedule) => {
                      const vault = MOCK_VAULTS.find(v => v.id === schedule.vaultId);
                      const timeStr = new Date(schedule.scheduledDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
                      return (
                        <div key={schedule.vaultId} className="flex justify-between items-center p-3 border-b last:border-0">
                          <div className="flex items-center gap-3">
                            <Clock className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm font-medium">{timeStr}</span>
                          </div>
                          <span className="text-sm">{vault?.name}</span>
                        </div>
                      );
                    })}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">AI Reasoning Notes</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground italic leading-relaxed">
                      "{suggestion.notes}"
                    </p>
                  </CardContent>
                </Card>

                <div className="flex gap-4">
                  <Button className="flex-1">Dispatch to Team</Button>
                  <Button variant="outline" className="flex-1">Print Manifest</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
