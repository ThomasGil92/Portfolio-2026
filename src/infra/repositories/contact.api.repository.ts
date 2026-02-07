import { CreateContactDTO, ContactResponse } from "@/src/domain/entities/contact";
import { ContactRepository } from "@/src/domain/repositories/contact.repository";

/**
 * Implémentation API du repository des messages de contact
 */
export const contactApiRepository: ContactRepository = {
  async send(data: CreateContactDTO): Promise<ContactResponse> {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!res.ok) {
      throw new Error("Échec de l'envoi du message");
    }

    return res.json();
  },
};
