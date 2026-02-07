import { CreateContactDTO, ContactResponse } from "@/src/domain/entities/contact";

/**
 * Interface du repository pour les messages de contact
 */
export interface ContactRepository {
  send(data: CreateContactDTO): Promise<ContactResponse>;
}
