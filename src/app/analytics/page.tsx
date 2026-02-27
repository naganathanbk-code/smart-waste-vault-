
"use client";

import React from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Pie, PieChart, Cell } from "recharts";

const wasteGenerationData = [
  { day: "Mon", wet: 400, dry: 240 },
  { day: "Tue", wet: 300, dry: 139 },
  { day: "Wed", wet: 200, dry: 980 },
  { day: "Thu", wet: 278, dry: 390 },
  { day: "Fri", wet: 189, dry: 480 },
  { day: "Sat", wet: 239, dry: 380 },
  { day: "Sun", wet: 349, dry: 430 },
];

const segregationRatio = [
  { name: "Wet Waste", value: 65, color: "hsl(var(--chart-1))" },
  { name: "Dry Waste", value: 35, color: "hsl(var(--chart-2))" },
];

export default function AnalyticsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-2xl font-headline font-bold tracking-tight">Waste Analytics</h1>
          </div>
        </header>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Daily Waste Generation</CardTitle>
                <CardDescription>Comparison between wet and dry waste volume (kg)</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px]">
                <ChartContainer config={{
                  wet: { label: "Wet Waste", color: "hsl(var(--chart-1))" },
                  dry: { label: "Dry Waste", color: "hsl(var(--chart-2))" }
                }}>
                  <BarChart data={wasteGenerationData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} />
                    <YAxis axisLine={false} tickLine={false} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                    <Bar dataKey="wet" fill="var(--color-wet)" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="dry" fill="var(--color-dry)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ChartContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Waste Segregation Efficiency</CardTitle>
                <CardDescription>Current ratio of source-level segregation</CardDescription>
              </CardHeader>
              <CardContent className="h-[350px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={segregationRatio}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={110}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {segregationRatio.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold">65%</span>
                  <span className="text-xs text-muted-foreground">Wet Waste</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Collection Efficiency Trend</CardTitle>
              <CardDescription>Percentage of vaults emptied before reaching 95% capacity</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ChartContainer config={{
                efficiency: { label: "Efficiency %", color: "hsl(var(--primary))" }
              }}>
                <BarChart data={[
                  { month: "Jan", efficiency: 88 },
                  { month: "Feb", efficiency: 92 },
                  { month: "Mar", efficiency: 85 },
                  { month: "Apr", efficiency: 95 },
                  { month: "May", efficiency: 98 },
                ]}>
                  <XAxis dataKey="month" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="efficiency" fill="var(--color-efficiency)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
