import { GithubRepository } from "@/src/domain/repositories/github.repository";
import { GithubRepo } from "@/src/domain/entities/github";

/**
 * Use cases pour la gestion des dépôts GitHub
 */
export const githubUseCases = (repository: GithubRepository) => ({
  getPinnedRepos: (username: string): Promise<GithubRepo[]> => repository.getPinnedRepos(username),
});
