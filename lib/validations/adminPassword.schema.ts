import { z } from "zod";

export const adminPasswordSchema = z.object({
  password: z.string().min(1, "Password is required"),
});

export type AdminPasswordFormData = z.infer<typeof adminPasswordSchema>;
