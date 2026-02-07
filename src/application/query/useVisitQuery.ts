"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  queryOptions,
} from "@tanstack/react-query";
import { visitUseCases } from "@/src/domain/usecases/visit.usecase";
import { visitApiRepository } from "@/src/infra/repositories/visit.api.repository";
import { Visit, VisitStats } from "@/src/domain/entities/visit";

const useCases = visitUseCases(visitApiRepository);

export const visitsQueryOptions = queryOptions({
  queryKey: ["visits"],
  queryFn: (): Promise<Visit[]> => useCases.getAllVisits(),
});

export const visitStatsQueryOptions = queryOptions({
  queryKey: ["visits", "stats"],
  queryFn: (): Promise<VisitStats> => useCases.getVisitStats(),
});

export function useVisitsQuery() {
  return useQuery(visitsQueryOptions);
}

export function useVisitStatsQuery() {
  return useQuery(visitStatsQueryOptions);
}

export function useTrackVisitMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["trackVisit"],
    mutationFn: () =>
      fetch("/api/visits", { method: "POST" }).then((res) => {
        if (!res.ok) throw new Error("Failed to track visit");
        return res.json();
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["visits"] });
    },
  });
}
