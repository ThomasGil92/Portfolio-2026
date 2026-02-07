/**
 * Entité représentant un message de contact
 */
export interface Contact {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

/**
 * DTO pour créer un nouveau message de contact
 */
export interface CreateContactDTO {
  name: string;
  email: string;
  message: string;
}

/**
 * Réponse après l'envoi d'un message de contact
 */
export interface ContactResponse {
  success: boolean;
  message?: string;
}
