"use client";

import { useQuery, queryOptions } from "@tanstack/react-query";
import { youtubeUseCases } from "@/src/domain/usecases/youtube.usecase";
import { youtubeApiRepository } from "@/src/infra/repositories/youtube.api.repository";
import { YouTubeVideo } from "@/src/domain/entities/youtube";

const useCases = youtubeUseCases(youtubeApiRepository);

export const youtubeVideosQueryOptions = queryOptions({
  queryKey: ["youtubeVideos"],
  queryFn: (): Promise<YouTubeVideo[]> => useCases.getVideos(),
  staleTime: 1000 * 60 * 30,
  gcTime: 1000 * 60 * 60,
});

export function useYoutubeVideos() {
  return useQuery(youtubeVideosQueryOptions);
}
