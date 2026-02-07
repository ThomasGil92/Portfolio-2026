import { YouTubeVideo } from "@/src/domain/entities/youtube";

/**
 * Interface du repository pour les vidéos YouTube
 */
export interface YouTubeRepository {
  getVideos(): Promise<YouTubeVideo[]>;
}
