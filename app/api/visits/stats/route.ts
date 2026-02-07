import { promises as fs } from "fs";
import path from "path";
import { Visit, VisitStats } from "@/src/domain/entities/visit";

const VISITS_FILE = path.join(process.cwd(), "data", "visits.json");

async function getVisits(): Promise<Visit[]> {
  try {
    const data = await fs.readFile(VISITS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function computeStats(visits: Visit[]): VisitStats {
  const visitsByCountry: Record<string, number> = {};
  const visitsByReferrer: Record<string, number> = {};
  const visitsByDate: Record<string, number> = {};

  for (const visit of visits) {
    visitsByCountry[visit.country] = (visitsByCountry[visit.country] || 0) + 1;

    const referrerDomain = getReferrerDomain(visit.referrer);
    visitsByReferrer[referrerDomain] = (visitsByReferrer[referrerDomain] || 0) + 1;

    const date = visit.timestamp.split("T")[0];
    visitsByDate[date] = (visitsByDate[date] || 0) + 1;
  }

  return {
    totalVisits: visits.length,
    visitsByCountry,
    visitsByReferrer,
    visitsByDate,
  };
}

function getReferrerDomain(referrer: string): string {
  if (referrer === "Direct" || !referrer) return "Direct";
  try {
    const url = new URL(referrer);
    return url.hostname;
  } catch {
    return referrer;
  }
}

export async function GET() {
  const visits = await getVisits();
  const stats = computeStats(visits);
  return Response.json(stats);
}
