"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Visit } from "@/src/domain/entities/visit";

interface VisitsTableProps {
  visits: Visit[];
}

export function VisitsTable({ visits }: VisitsTableProps) {
  const sortedVisits = [...visits].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Visits</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Country</TableHead>
              <TableHead>City</TableHead>
              <TableHead>Referrer</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedVisits.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-muted-foreground">
                  No visits recorded yet
                </TableCell>
              </TableRow>
            ) : (
              sortedVisits.map((visit) => (
                <TableRow key={visit.id}>
                  <TableCell>
                    {new Date(visit.timestamp).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">
                      {visit.countryCode} {visit.country}
                    </Badge>
                  </TableCell>
                  <TableCell>{visit.city}</TableCell>
                  <TableCell className="max-w-[200px] truncate">
                    {visit.referrer}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
