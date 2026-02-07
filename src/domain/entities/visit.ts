/**
 * Entité représentant une visite sur le site
 */
export interface Visit {
  id: string;
  country: string;
  countryCode: string;
  city: string;
  referrer: string;
  timestamp: string;
  userAgent: string;
  ip: string;
}

/**
 * DTO pour créer une nouvelle visite
 */
export interface CreateVisitDTO {
  country: string;
  countryCode: string;
  city: string;
  referrer: string;
  userAgent: string;
}

/**
 * Réponse de l'API de géolocalisation (ip-api.com)
 */
export interface GeoLocationResponse {
  status: string;
  country: string;
  countryCode: string;
  city: string;
  query: string;
}

/**
 * Statistiques des visites pour le dashboard
 */
export interface VisitStats {
  totalVisits: number;
  visitsByCountry: Record<string, number>;
  visitsByReferrer: Record<string, number>;
  visitsByDate: Record<string, number>;
}
