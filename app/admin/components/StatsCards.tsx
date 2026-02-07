"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { VisitStats } from "@/src/domain/entities/visit";
import { Globe, Users, Link, Calendar } from "lucide-react";

interface StatsCardsProps {
  stats: VisitStats | undefined;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const uniqueCountries = Object.keys(stats?.visitsByCountry || {}).length;
  const uniqueReferrers = Object.keys(stats?.visitsByReferrer || {}).length;
  const uniqueDates = Object.keys(stats?.visitsByDate || {}).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Visits</CardTitle>
          <Users className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{stats?.totalVisits || 0}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Countries</CardTitle>
          <Globe className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{uniqueCountries}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Referrers</CardTitle>
          <Link className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{uniqueReferrers}</div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Days</CardTitle>
          <Calendar className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{uniqueDates}</div>
        </CardContent>
      </Card>
    </div>
  );
}
