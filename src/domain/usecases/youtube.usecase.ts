import { YouTubeRepository } from "@/src/domain/repositories/youtube.repository";
import { YouTubeVideo } from "@/src/domain/entities/youtube";

/**
 * Use cases pour la gestion des vidéos YouTube
 */
export const youtubeUseCases = (repository: YouTubeRepository) => ({
  getVideos: (): Promise<YouTubeVideo[]> => repository.getVideos(),
});
