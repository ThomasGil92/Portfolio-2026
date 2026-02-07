/**
 * Entité représentant un dépôt GitHub
 */
export interface GithubRepo {
  name: string;
  description: string;
  url: string;
  stargazersCount: number;
  primaryLanguage: {
    name: string;
  } | null;
  owner: {
    login: string;
    avatarUrl: string;
  };
}

/**
 * DTO pour récupérer les dépôts épinglés d'un utilisateur
 */
export interface GetPinnedReposDTO {
  username: string;
}
