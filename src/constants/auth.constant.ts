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