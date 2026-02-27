
"use client";

import React from "react";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/layout/app-sidebar";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { MOCK_LOGS } from "@/app/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download, Plus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

export default function LogsPage() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-16 shrink-0 items-center justify-between px-6 border-b">
          <div className="flex items-center gap-4">
            <SidebarTrigger />
            <h1 className="text-2xl font-headline font-bold tracking-tight">Collection Logs</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" /> Export CSV
            </Button>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" /> Log Manual Collection
            </Button>
          </div>
        </header>

        <div className="p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="relative w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Filter by vault name..." className="pl-10" />
            </div>
            <div className="flex gap-2">
              <Badge variant="secondary" className="cursor-pointer">Today</Badge>
              <Badge variant="outline" className="cursor-pointer">Last 7 Days</Badge>
              <Badge variant="outline" className="cursor-pointer">This Month</Badge>
            </div>
          </div>

          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vault Name</TableHead>
                    <TableHead>Collected At</TableHead>
                    <TableHead>Fill Level (Before)</TableHead>
                    <TableHead>Staff Member</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {MOCK_LOGS.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="font-medium">{log.vaultName}</TableCell>
                      <TableCell>{new Date(log.collectedAt).toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-muted h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-primary h-full" 
                              style={{ width: `${log.fillLevelAtCollection}%` }} 
                            />
                          </div>
                          <span className="text-xs">{log.fillLevelAtCollection}%</span>
                        </div>
                      </TableCell>
                      <TableCell>{log.collectorName}</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                          Completed
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                  {/* Mock some additional rows for a fuller list */}
                  {[1, 2, 3].map(i => (
                    <TableRow key={`extra-${i}`}>
                      <TableCell className="font-medium">Periyar Bus Stand</TableCell>
                      <TableCell>2024-05-19 14:30:12</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-muted h-2 rounded-full overflow-hidden">
                            <div 
                              className="bg-primary h-full" 
                              style={{ width: `${88 + i}%` }} 
                            />
                          </div>
                          <span className="text-xs">{88 + i}%</span>
                        </div>
                      </TableCell>
                      <TableCell>Anand S.</TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-green-200">
                          Completed
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}
