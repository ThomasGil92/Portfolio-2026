import { GithubRepo } from "@/src/domain/entities/github";

/**
 * Interface du repository pour les dépôts GitHub
 */
export interface GithubRepository {
  getPinnedRepos(username: string): Promise<GithubRepo[]>;
}
