"use client";

import { useQuery, queryOptions } from "@tanstack/react-query";
import { githubUseCases } from "@/src/domain/usecases/github.usecase";
import { githubApiRepository } from "@/src/infra/repositories/github.api.repository";
import { GithubRepo } from "@/src/domain/entities/github";

const useCases = githubUseCases(githubApiRepository);

export const pinnedReposQueryOptions = (username: string) =>
  queryOptions({
    queryKey: ["pinnedRepos", username],
    queryFn: (): Promise<GithubRepo[]> => useCases.getPinnedRepos(username),
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 60,
  });

export function usePinnedRepos(username: string) {
  return useQuery(pinnedReposQueryOptions(username));
}
