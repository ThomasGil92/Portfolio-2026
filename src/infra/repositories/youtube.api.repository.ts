import { YouTubeVideo } from "@/src/domain/entities/youtube";
import { YouTubeRepository } from "@/src/domain/repositories/youtube.repository";

/**
 * Implémentation API du repository des vidéos YouTube
 */
export const youtubeApiRepository: YouTubeRepository = {
  async getVideos(): Promise<YouTubeVideo[]> {
    const res = await fetch("/api/youtube/videos");
    if (!res.ok) throw new Error("Failed to fetch YouTube videos");
    return res.json();
  },
};
