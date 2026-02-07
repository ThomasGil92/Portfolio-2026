import { ContactRepository } from "@/src/domain/repositories/contact.repository";
import { CreateContactDTO, ContactResponse } from "@/src/domain/entities/contact";

/**
 * Use cases pour la gestion des messages de contact
 */
export const contactUseCases = (repository: ContactRepository) => ({
  sendMessage: (data: CreateContactDTO): Promise<ContactResponse> => repository.send(data),
});
