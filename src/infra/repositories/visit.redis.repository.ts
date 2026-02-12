import { Redis } from "@upstash/redis";
import {
  Visit,
  CreateVisitDTO,
  VisitStats,
} from "@/src/domain/entities/visit";
import { VisitRepository } from "@/src/domain/repositories/visit.repository";

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
});

const VISITS_KEY = "visits";

export const visitRedisRepository: VisitRepository = {
  async getAll(): Promise<Visit[]> {
    const visits = await redis.get<Visit[]>(VISITS_KEY);
    return visits || [];
  },

  async create(data: CreateVisitDTO): Promise<Visit> {
    const visit: Visit = {
      id: crypto.randomUUID(),
      ...data,
      timestamp: new Date().toISOString(),
      ip: "",
    };

    const visits = await this.getAll();
    visits.push(visit);
    await redis.set(VISITS_KEY, visits);

    return visit;
  },

  async getStats(): Promise<VisitStats> {
    const visits = await this.getAll();

    const visitsByCountry: Record<string, number> = {};
    const visitsByReferrer: Record<string, number> = {};
    const visitsByDate: Record<string, number> = {};

    visits.forEach((visit) => {
      visitsByCountry[visit.country] =
        (visitsByCountry[visit.country] || 0) + 1;
      visitsByReferrer[visit.referrer] =
        (visitsByReferrer[visit.referrer] || 0) + 1;

      const date = new Date(visit.timestamp).toISOString().split("T")[0];
      visitsByDate[date] = (visitsByDate[date] || 0) + 1;
    });

    return {
      totalVisits: visits.length,
      visitsByCountry,
      visitsByReferrer,
      visitsByDate,
    };
  },
};
