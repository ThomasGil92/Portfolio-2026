import { Visit, CreateVisitDTO, VisitStats } from "@/src/domain/entities/visit";

/**
 * Interface du repository pour les visites
 */
export interface VisitRepository {
  getAll(): Promise<Visit[]>;
  create(visit: CreateVisitDTO): Promise<Visit>;
  getStats(): Promise<VisitStats>;
}
