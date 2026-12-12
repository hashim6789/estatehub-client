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
  LOGIN_SUCCESS: "Welcome back!",
  REGISTER_FAILED: "Registration failed. Please try again.",
  REGISTER_SUCCESS: "Account created successfully. Please log in.",
  LOGOUT_SUCCESS: "You have been logged out.",
  LOGOUT_FAILED: "Logout failed. Please try again.",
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

export const AUTH_UI = {
  LOGIN_TITLE: "Welcome Back",
  LOGIN_SUBTITLE: "Login to access your account.",
  LOGIN_SUBMIT: "Login",
  LOGIN_FOOTER: "Don't have an account?",
  LOGIN_FOOTER_LINK: "Register",
  REGISTER_TITLE: "Create Account",
  REGISTER_SUBTITLE: "Register to get started.",
  REGISTER_SUBMIT: "Create Account",
  REGISTER_FOOTER: "Already have an account?",
  REGISTER_FOOTER_LINK: "Login",
  DASHBOARD_TITLE: "Dashboard",
  DASHBOARD_WELCOME_PREFIX: "Welcome,",
  DASHBOARD_WELCOME_MIDDLE: "You are logged in as",
  DASHBOARD_EMAIL: "Email",
  DASHBOARD_PROPERTIES: "Properties",
  DASHBOARD_MANAGE_LISTINGS: "Manage your listings →",
  NAV_GREETING: "Hi",
} as const;
export const AUTH_VALIDATION = {
  EMAIL_INVALID: "Please enter a valid email address",
  PASSWORD_REQUIRED: "Password is required",
  NAME_MIN: "Name must contain at least 2 characters",
  PASSWORD_MIN: "Password must contain at least 8 characters",
  CONFIRM_PASSWORD_REQUIRED: "Please confirm your password",
  PASSWORDS_MISMATCH: "Passwords do not match",
} as const;
