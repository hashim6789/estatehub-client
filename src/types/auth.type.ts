import type { z } from "zod";
import { loginSchema } from "@/src/validations/auth/login.schema";
import { registerSchema } from "@/src/validations/auth/register.schema";

export type LoginRequest = z.infer<typeof loginSchema>;

export type RegisterRequest = z.infer<typeof registerSchema>;

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: "USER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  data: { user: AuthUser };
  message: string;
}

export interface MessageResponse {
  data: null;
  message: string;
}