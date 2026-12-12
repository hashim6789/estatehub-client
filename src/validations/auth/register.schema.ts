import { z } from "zod";
import { AUTH_VALIDATION } from "@/src/constants";

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, AUTH_VALIDATION.NAME_MIN),

    email: z
      .string()
      .trim()
      .toLowerCase()
      .email(AUTH_VALIDATION.EMAIL_INVALID),

    password: z
      .string()
      .min(8, AUTH_VALIDATION.PASSWORD_MIN),

    confirmPassword: z
      .string()
      .min(1, AUTH_VALIDATION.CONFIRM_PASSWORD_REQUIRED),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: AUTH_VALIDATION.PASSWORDS_MISMATCH,
    path: ["confirmPassword"],
  });

export type RegisterFormData = z.infer<typeof registerSchema>;
