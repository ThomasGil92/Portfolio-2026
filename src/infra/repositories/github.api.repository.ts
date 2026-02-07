import { GithubRepo } from "@/src/domain/entities/github";
import { GithubRepository } from "@/src/domain/repositories/github.repository";

/**
 * Implémentation API du repository des dépôts GitHub
 */
export const githubApiRepository: GithubRepository = {
  async getPinnedRepos(username: string): Promise<GithubRepo[]> {
    const res = await fetch(`/api/github/pinned-repos?username=${username}`);

    if (!res.ok) {
      throw new Error("Failed to fetch pinned repos");
    }

    return res.json();
  },
};
