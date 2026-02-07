import { NextRequest } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import {
  Visit,
  CreateVisitDTO,
  GeoLocationResponse,
} from "@/src/domain/entities/visit";

const VISITS_FILE = path.join(process.cwd(), "data", "visits.json");

async function getVisits(): Promise<Visit[]> {
  try {
    const data = await fs.readFile(VISITS_FILE, "utf-8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

async function saveVisits(visits: Visit[]): Promise<void> {
  await fs.writeFile(VISITS_FILE, JSON.stringify(visits, null, 2));
}

function isLocalIp(ip: string): boolean {
  return (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip.startsWith("192.168.") ||
    ip.startsWith("10.") ||
    ip.startsWith("172.16.")
  );
}

async function getGeoLocation(ip: string): Promise<GeoLocationResponse> {
  if (isLocalIp(ip)) {
    return {
      status: "success",
      country: "Local",
      countryCode: "LO",
      city: "Localhost",
      query: ip,
    };
  }

  try {
    const res = await fetch(`http://ip-api.com/json/${ip}?fields=status,country,countryCode,city,query`);
    if (!res.ok) throw new Error("Geolocation failed");
    const data = await res.json();
    if (data.status === "fail") {
      return {
        status: "fail",
        country: "Unknown",
        countryCode: "XX",
        city: "Unknown",
        query: ip,
      };
    }
    return data;
  } catch {
    return {
      status: "fail",
      country: "Unknown",
      countryCode: "XX",
      city: "Unknown",
      query: ip,
    };
  }
}

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = request.headers.get("x-real-ip");
  if (realIp) {
    return realIp;
  }
  return "127.0.0.1";
}

export async function GET() {
  const visits = await getVisits();
  return Response.json(visits);
}

export async function POST(request: NextRequest) {
  const ip = getClientIp(request);
  const userAgent = request.headers.get("user-agent") || "Unknown";
  const referer = request.headers.get("referer") || "Direct";

  const geo = await getGeoLocation(ip);

  const visitData: CreateVisitDTO = {
    country: geo.country,
    countryCode: geo.countryCode,
    city: geo.city,
    referrer: referer,
    userAgent,
  };

  const visit: Visit = {
    id: crypto.randomUUID(),
    ...visitData,
    timestamp: new Date().toISOString(),
    ip,
  };

  const visits = await getVisits();
  visits.push(visit);
  await saveVisits(visits);

  return Response.json(visit, { status: 201 });
}
