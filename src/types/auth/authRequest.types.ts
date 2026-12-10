import type { z } from "zod";
import { loginSchema } from "@/src/validations/auth/login.schema";
import { registerSchema } from "@/src/validations/auth/register.schema";

export type LoginRequest = z.infer<typeof loginSchema>;

export type RegisterRequest = z.infer<typeof registerSchema>;