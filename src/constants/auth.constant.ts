import { FieldDef } from "../components/form";
import { LoginFormData } from "../validations/auth/login.schema";
import { RegisterFormData } from "../validations/auth/register.schema";

export const AUTH_ENDPOINTS = {
    REGISTER: "/auth/register",
    LOGIN: "/auth/login",
    ME: "/auth/me",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
  } as const;

export const AUTH_MESSAGES = {
  LOGIN_FAILED: "Login failed. Please try again.",
  REGISTER_FAILED: "Registration failed. Please try again.",
} as const;

export const LOGIN_FIELD: FieldDef<LoginFormData>[] = [
  { name: "email", label: "Email Address", type: "email", placeholder: "Enter your email" },
  { name: "password", label: "Password", type: "password", placeholder: "Enter your password" },
];

export const REGISTER_FIELD: FieldDef<RegisterFormData>[] = [
  { name: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
  { name: "email", label: "Email Address", type: "email", placeholder: "Enter your email" },
  { name: "password", label: "Password", type: "password", placeholder: "Enter your password" },
  { name: "confirmPassword", label: "Confirm Password", type: "password", placeholder: "Confirm your password" },
];