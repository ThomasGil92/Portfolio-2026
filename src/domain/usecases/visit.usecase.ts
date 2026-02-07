import { VisitRepository } from "@/src/domain/repositories/visit.repository";
import { CreateVisitDTO, Visit, VisitStats } from "@/src/domain/entities/visit";

/**
 * Use cases pour la gestion des visites
 */
export const visitUseCases = (repository: VisitRepository) => ({
  getAllVisits: (): Promise<Visit[]> => repository.getAll(),

  trackVisit: (data: CreateVisitDTO): Promise<Visit> => repository.create(data),

  getVisitStats: (): Promise<VisitStats> => repository.getStats(),
});
