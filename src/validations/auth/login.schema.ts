import { z } from "zod";
import { AUTH_VALIDATION } from "@/src/constants";

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email(AUTH_VALIDATION.EMAIL_INVALID),

  password: z
    .string()
    .min(1, AUTH_VALIDATION.PASSWORD_REQUIRED),
});

export type LoginFormData = z.infer<typeof loginSchema>;
