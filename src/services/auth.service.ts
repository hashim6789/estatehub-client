import { API_ENDPOINTS } from "@/src/constants";
import { apiClient } from "@/src/services/api/client";
import type { LoginRequest, RegisterRequest } from "@/src/types/auth/authRequest.types";
import type { AuthUser } from "@/src/types/auth/authResponse.types";

export async function registerUser(payload: RegisterRequest): Promise<AuthUser> {
  const data = await apiClient<{ user: AuthUser }>(API_ENDPOINTS.AUTH.REGISTER, {
    method: "POST",
    body: JSON.stringify({
      name: payload.name,
      email: payload.email,
      password: payload.password,
    }),
  });
  return data.user;
}

export async function loginUser(payload: LoginRequest): Promise<AuthUser> {
  const data = await apiClient<{ user: AuthUser }>(API_ENDPOINTS.AUTH.LOGIN, {
    method: "POST",
    body: JSON.stringify(payload),
  });
  return data.user;
}

export async function getMe(): Promise<AuthUser> {
  const data = await apiClient<{ user: AuthUser }>(API_ENDPOINTS.AUTH.ME, {
    method: "GET",
  });
  return data.user;
}

export async function logoutUser(): Promise<void> {
  await apiClient<null>(API_ENDPOINTS.AUTH.LOGOUT, { method: "POST" });
}
