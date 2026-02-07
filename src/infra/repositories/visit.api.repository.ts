import {
  Visit,
  CreateVisitDTO,
  VisitStats,
} from "@/src/domain/entities/visit";
import { VisitRepository } from "@/src/domain/repositories/visit.repository";

/**
 * Implémentation API du repository des visites
 */
export const visitApiRepository: VisitRepository = {
  async getAll(): Promise<Visit[]> {
    const res = await fetch("/api/visits");
    if (!res.ok) throw new Error("Failed to fetch visits");
    return res.json();
  },

  async create(data: CreateVisitDTO): Promise<Visit> {
    const res = await fetch("/api/visits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (!res.ok) throw new Error("Failed to track visit");
    return res.json();
  },

  async getStats(): Promise<VisitStats> {
    const res = await fetch("/api/visits/stats");
    if (!res.ok) throw new Error("Failed to fetch visit stats");
    return res.json();
  },
};
