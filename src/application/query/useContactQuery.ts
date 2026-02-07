"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { contactUseCases } from "@/src/domain/usecases/contact.usecase";
import { contactApiRepository } from "@/src/infra/repositories/contact.api.repository";
import { CreateContactDTO } from "@/src/domain/entities/contact";

const useCases = contactUseCases(contactApiRepository);

export function useContactMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey: ["contact"],
    mutationFn: (data: CreateContactDTO) => useCases.sendMessage(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contact"] });
    },
  });
}
