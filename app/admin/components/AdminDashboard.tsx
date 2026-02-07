"use client";

import { useState } from "react";
import {
  useVisitsQuery,
  useVisitStatsQuery,
} from "@/src/application/query/useVisitQuery";
import { StatsCards } from "./StatsCards";
import { VisitsTable } from "./VisitsTable";
import { VisitsChart } from "./VisitsChart";
import { CountryChart } from "./CountryChart";
import { VisitFilters } from "./VisitFilters";

export function AdminDashboard() {
  const { data: visits, isPending: visitsLoading } = useVisitsQuery();
  const { data: stats, isPending: statsLoading } = useVisitStatsQuery();

  const [countryFilter, setCountryFilter] = useState<string>("all");
  const [dateFilter, setDateFilter] = useState<string>("all");

  if (visitsLoading || statsLoading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary" />
      </div>
    );
  }

  const countries = [...new Set(visits?.map((v) => v.country) || [])];
  const dates = [...new Set(visits?.map((v) => v.timestamp.split("T")[0]) || [])];

  const filteredVisits = visits?.filter((visit) => {
    const matchesCountry =
      countryFilter === "all" || visit.country === countryFilter;
    const matchesDate =
      dateFilter === "all" || visit.timestamp.startsWith(dateFilter);
    return matchesCountry && matchesDate;
  });

  return (
    <div className="container mx-auto py-8 px-4 space-y-8">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Visitor Analytics</h1>
        <p className="text-muted-foreground">
          Track and analyze your website visitors
        </p>
      </header>

      <StatsCards stats={stats} />

      <div className="grid gap-6 lg:grid-cols-2">
        <VisitsChart visitsByDate={stats?.visitsByDate || {}} />
        <CountryChart visitsByCountry={stats?.visitsByCountry || {}} />
      </div>

      <VisitFilters
        countries={countries}
        dates={dates}
        countryFilter={countryFilter}
        dateFilter={dateFilter}
        onCountryChange={setCountryFilter}
        onDateChange={setDateFilter}
      />

      <VisitsTable visits={filteredVisits || []} />
    </div>
  );
}
